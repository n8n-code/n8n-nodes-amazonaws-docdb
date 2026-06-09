import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "GET Add Source Identifier To Subscription",
					"value": "GET Add Source Identifier To Subscription",
					"action": "GET Add Source Identifier To Subscription",
					"description": "Adds a source identifier to an existing event notification subscription.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=AddSourceIdentifierToSubscription"
						}
					}
				},
				{
					"name": "POST Add Source Identifier To Subscription",
					"value": "POST Add Source Identifier To Subscription",
					"action": "POST Add Source Identifier To Subscription",
					"description": "Adds a source identifier to an existing event notification subscription.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=AddSourceIdentifierToSubscription"
						}
					}
				},
				{
					"name": "GET Add Tags To Resource",
					"value": "GET Add Tags To Resource",
					"action": "GET Add Tags To Resource",
					"description": "Adds metadata tags to an Amazon DocumentDB resource. You can use these tags with cost allocation reporting to track costs that are associated with Amazon DocumentDB resources or in a <code>Condition</code> statement in an Identity and Access Management (IAM) policy for Amazon DocumentDB.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=AddTagsToResource"
						}
					}
				},
				{
					"name": "POST Add Tags To Resource",
					"value": "POST Add Tags To Resource",
					"action": "POST Add Tags To Resource",
					"description": "Adds metadata tags to an Amazon DocumentDB resource. You can use these tags with cost allocation reporting to track costs that are associated with Amazon DocumentDB resources or in a <code>Condition</code> statement in an Identity and Access Management (IAM) policy for Amazon DocumentDB.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=AddTagsToResource"
						}
					}
				},
				{
					"name": "GET Apply Pending Maintenance Action",
					"value": "GET Apply Pending Maintenance Action",
					"action": "GET Apply Pending Maintenance Action",
					"description": "Applies a pending maintenance action to a resource (for example, to an Amazon DocumentDB instance).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ApplyPendingMaintenanceAction"
						}
					}
				},
				{
					"name": "POST Apply Pending Maintenance Action",
					"value": "POST Apply Pending Maintenance Action",
					"action": "POST Apply Pending Maintenance Action",
					"description": "Applies a pending maintenance action to a resource (for example, to an Amazon DocumentDB instance).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ApplyPendingMaintenanceAction"
						}
					}
				},
				{
					"name": "GET Copy DB Cluster Parameter Group",
					"value": "GET Copy DB Cluster Parameter Group",
					"action": "GET Copy DB Cluster Parameter Group",
					"description": "Copies the specified cluster parameter group.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CopyDBClusterParameterGroup"
						}
					}
				},
				{
					"name": "POST Copy DB Cluster Parameter Group",
					"value": "POST Copy DB Cluster Parameter Group",
					"action": "POST Copy DB Cluster Parameter Group",
					"description": "Copies the specified cluster parameter group.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CopyDBClusterParameterGroup"
						}
					}
				},
				{
					"name": "GET Copy DB Cluster Snapshot",
					"value": "GET Copy DB Cluster Snapshot",
					"action": "GET Copy DB Cluster Snapshot",
					"description": "<p>Copies a snapshot of a cluster.</p> <p>To copy a cluster snapshot from a shared manual cluster snapshot, <code>SourceDBClusterSnapshotIdentifier</code> must be the Amazon Resource Name (ARN) of the shared cluster snapshot. You can only copy a shared DB cluster snapshot, whether encrypted or not, in the same Amazon Web Services Region.</p> <p>To cancel the copy operation after it is in progress, delete the target cluster snapshot identified by <code>TargetDBClusterSnapshotIdentifier</code> while that cluster snapshot is in the <i>copying</i> status.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CopyDBClusterSnapshot"
						}
					}
				},
				{
					"name": "POST Copy DB Cluster Snapshot",
					"value": "POST Copy DB Cluster Snapshot",
					"action": "POST Copy DB Cluster Snapshot",
					"description": "<p>Copies a snapshot of a cluster.</p> <p>To copy a cluster snapshot from a shared manual cluster snapshot, <code>SourceDBClusterSnapshotIdentifier</code> must be the Amazon Resource Name (ARN) of the shared cluster snapshot. You can only copy a shared DB cluster snapshot, whether encrypted or not, in the same Amazon Web Services Region.</p> <p>To cancel the copy operation after it is in progress, delete the target cluster snapshot identified by <code>TargetDBClusterSnapshotIdentifier</code> while that cluster snapshot is in the <i>copying</i> status.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CopyDBClusterSnapshot"
						}
					}
				},
				{
					"name": "GET Create DB Cluster",
					"value": "GET Create DB Cluster",
					"action": "GET Create DB Cluster",
					"description": "Creates a new Amazon DocumentDB cluster.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CreateDBCluster"
						}
					}
				},
				{
					"name": "POST Create DB Cluster",
					"value": "POST Create DB Cluster",
					"action": "POST Create DB Cluster",
					"description": "Creates a new Amazon DocumentDB cluster.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CreateDBCluster"
						}
					}
				},
				{
					"name": "GET Create DB Cluster Parameter Group",
					"value": "GET Create DB Cluster Parameter Group",
					"action": "GET Create DB Cluster Parameter Group",
					"description": "<p>Creates a new cluster parameter group.</p> <p>Parameters in a cluster parameter group apply to all of the instances in a cluster.</p> <p>A cluster parameter group is initially created with the default parameters for the database engine used by instances in the cluster. In Amazon DocumentDB, you cannot make modifications directly to the <code>default.docdb3.6</code> cluster parameter group. If your Amazon DocumentDB cluster is using the default cluster parameter group and you want to modify a value in it, you must first <a href=\"https://docs.aws.amazon.com/documentdb/latest/developerguide/cluster_parameter_group-create.html\"> create a new parameter group</a> or <a href=\"https://docs.aws.amazon.com/documentdb/latest/developerguide/cluster_parameter_group-copy.html\"> copy an existing parameter group</a>, modify it, and then apply the modified parameter group to your cluster. For the new cluster parameter group and associated settings to take effect, you must then reboot the instances in the cluster without failover. For more information, see <a href=\"https://docs.aws.amazon.com/documentdb/latest/developerguide/cluster_parameter_group-modify.html\"> Modifying Amazon DocumentDB Cluster Parameter Groups</a>. </p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CreateDBClusterParameterGroup"
						}
					}
				},
				{
					"name": "POST Create DB Cluster Parameter Group",
					"value": "POST Create DB Cluster Parameter Group",
					"action": "POST Create DB Cluster Parameter Group",
					"description": "<p>Creates a new cluster parameter group.</p> <p>Parameters in a cluster parameter group apply to all of the instances in a cluster.</p> <p>A cluster parameter group is initially created with the default parameters for the database engine used by instances in the cluster. In Amazon DocumentDB, you cannot make modifications directly to the <code>default.docdb3.6</code> cluster parameter group. If your Amazon DocumentDB cluster is using the default cluster parameter group and you want to modify a value in it, you must first <a href=\"https://docs.aws.amazon.com/documentdb/latest/developerguide/cluster_parameter_group-create.html\"> create a new parameter group</a> or <a href=\"https://docs.aws.amazon.com/documentdb/latest/developerguide/cluster_parameter_group-copy.html\"> copy an existing parameter group</a>, modify it, and then apply the modified parameter group to your cluster. For the new cluster parameter group and associated settings to take effect, you must then reboot the instances in the cluster without failover. For more information, see <a href=\"https://docs.aws.amazon.com/documentdb/latest/developerguide/cluster_parameter_group-modify.html\"> Modifying Amazon DocumentDB Cluster Parameter Groups</a>. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CreateDBClusterParameterGroup"
						}
					}
				},
				{
					"name": "GET Create DB Cluster Snapshot",
					"value": "GET Create DB Cluster Snapshot",
					"action": "GET Create DB Cluster Snapshot",
					"description": "Creates a snapshot of a cluster. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CreateDBClusterSnapshot"
						}
					}
				},
				{
					"name": "POST Create DB Cluster Snapshot",
					"value": "POST Create DB Cluster Snapshot",
					"action": "POST Create DB Cluster Snapshot",
					"description": "Creates a snapshot of a cluster. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CreateDBClusterSnapshot"
						}
					}
				},
				{
					"name": "GET Create DB Instance",
					"value": "GET Create DB Instance",
					"action": "GET Create DB Instance",
					"description": "Creates a new instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CreateDBInstance"
						}
					}
				},
				{
					"name": "POST Create DB Instance",
					"value": "POST Create DB Instance",
					"action": "POST Create DB Instance",
					"description": "Creates a new instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CreateDBInstance"
						}
					}
				},
				{
					"name": "GET Create DB Subnet Group",
					"value": "GET Create DB Subnet Group",
					"action": "GET Create DB Subnet Group",
					"description": "Creates a new subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CreateDBSubnetGroup"
						}
					}
				},
				{
					"name": "POST Create DB Subnet Group",
					"value": "POST Create DB Subnet Group",
					"action": "POST Create DB Subnet Group",
					"description": "Creates a new subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CreateDBSubnetGroup"
						}
					}
				},
				{
					"name": "GET Create Event Subscription",
					"value": "GET Create Event Subscription",
					"action": "GET Create Event Subscription",
					"description": "<p>Creates an Amazon DocumentDB event notification subscription. This action requires a topic Amazon Resource Name (ARN) created by using the Amazon DocumentDB console, the Amazon SNS console, or the Amazon SNS API. To obtain an ARN with Amazon SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the Amazon SNS console.</p> <p>You can specify the type of source (<code>SourceType</code>) that you want to be notified of. You can also provide a list of Amazon DocumentDB sources (<code>SourceIds</code>) that trigger the events, and you can provide a list of event categories (<code>EventCategories</code>) for events that you want to be notified of. For example, you can specify <code>SourceType = db-instance</code>, <code>SourceIds = mydbinstance1, mydbinstance2</code> and <code>EventCategories = Availability, Backup</code>.</p> <p>If you specify both the <code>SourceType</code> and <code>SourceIds</code> (such as <code>SourceType = db-instance</code> and <code>SourceIdentifier = myDBInstance1</code>), you are notified of all the <code>db-instance</code> events for the specified source. If you specify a <code>SourceType</code> but do not specify a <code>SourceIdentifier</code>, you receive notice of the events for that source type for all your Amazon DocumentDB sources. If you do not specify either the <code>SourceType</code> or the <code>SourceIdentifier</code>, you are notified of events generated from all Amazon DocumentDB sources belonging to your customer account.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CreateEventSubscription"
						}
					}
				},
				{
					"name": "POST Create Event Subscription",
					"value": "POST Create Event Subscription",
					"action": "POST Create Event Subscription",
					"description": "<p>Creates an Amazon DocumentDB event notification subscription. This action requires a topic Amazon Resource Name (ARN) created by using the Amazon DocumentDB console, the Amazon SNS console, or the Amazon SNS API. To obtain an ARN with Amazon SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the Amazon SNS console.</p> <p>You can specify the type of source (<code>SourceType</code>) that you want to be notified of. You can also provide a list of Amazon DocumentDB sources (<code>SourceIds</code>) that trigger the events, and you can provide a list of event categories (<code>EventCategories</code>) for events that you want to be notified of. For example, you can specify <code>SourceType = db-instance</code>, <code>SourceIds = mydbinstance1, mydbinstance2</code> and <code>EventCategories = Availability, Backup</code>.</p> <p>If you specify both the <code>SourceType</code> and <code>SourceIds</code> (such as <code>SourceType = db-instance</code> and <code>SourceIdentifier = myDBInstance1</code>), you are notified of all the <code>db-instance</code> events for the specified source. If you specify a <code>SourceType</code> but do not specify a <code>SourceIdentifier</code>, you receive notice of the events for that source type for all your Amazon DocumentDB sources. If you do not specify either the <code>SourceType</code> or the <code>SourceIdentifier</code>, you are notified of events generated from all Amazon DocumentDB sources belonging to your customer account.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CreateEventSubscription"
						}
					}
				},
				{
					"name": "GET Create Global Cluster",
					"value": "GET Create Global Cluster",
					"action": "GET Create Global Cluster",
					"description": "<p>Creates an Amazon DocumentDB global cluster that can span multiple multiple Amazon Web Services Regions. The global cluster contains one primary cluster with read-write capability, and up-to give read-only secondary clusters. Global clusters uses storage-based fast replication across regions with latencies less than one second, using dedicated infrastructure with no impact to your workload’s performance.</p> <p/> <p>You can create a global cluster that is initially empty, and then add a primary and a secondary to it. Or you can specify an existing cluster during the create operation, and this cluster becomes the primary of the global cluster. </p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CreateGlobalCluster"
						}
					}
				},
				{
					"name": "POST Create Global Cluster",
					"value": "POST Create Global Cluster",
					"action": "POST Create Global Cluster",
					"description": "<p>Creates an Amazon DocumentDB global cluster that can span multiple multiple Amazon Web Services Regions. The global cluster contains one primary cluster with read-write capability, and up-to give read-only secondary clusters. Global clusters uses storage-based fast replication across regions with latencies less than one second, using dedicated infrastructure with no impact to your workload’s performance.</p> <p/> <p>You can create a global cluster that is initially empty, and then add a primary and a secondary to it. Or you can specify an existing cluster during the create operation, and this cluster becomes the primary of the global cluster. </p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CreateGlobalCluster"
						}
					}
				},
				{
					"name": "GET Delete DB Cluster",
					"value": "GET Delete DB Cluster",
					"action": "GET Delete DB Cluster",
					"description": "<p>Deletes a previously provisioned cluster. When you delete a cluster, all automated backups for that cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified cluster are not deleted.</p> <p/>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeleteDBCluster"
						}
					}
				},
				{
					"name": "POST Delete DB Cluster",
					"value": "POST Delete DB Cluster",
					"action": "POST Delete DB Cluster",
					"description": "<p>Deletes a previously provisioned cluster. When you delete a cluster, all automated backups for that cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified cluster are not deleted.</p> <p/>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeleteDBCluster"
						}
					}
				},
				{
					"name": "GET Delete DB Cluster Parameter Group",
					"value": "GET Delete DB Cluster Parameter Group",
					"action": "GET Delete DB Cluster Parameter Group",
					"description": "Deletes a specified cluster parameter group. The cluster parameter group to be deleted can't be associated with any clusters.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeleteDBClusterParameterGroup"
						}
					}
				},
				{
					"name": "POST Delete DB Cluster Parameter Group",
					"value": "POST Delete DB Cluster Parameter Group",
					"action": "POST Delete DB Cluster Parameter Group",
					"description": "Deletes a specified cluster parameter group. The cluster parameter group to be deleted can't be associated with any clusters.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeleteDBClusterParameterGroup"
						}
					}
				},
				{
					"name": "GET Delete DB Cluster Snapshot",
					"value": "GET Delete DB Cluster Snapshot",
					"action": "GET Delete DB Cluster Snapshot",
					"description": "<p>Deletes a cluster snapshot. If the snapshot is being copied, the copy operation is terminated.</p> <note> <p>The cluster snapshot must be in the <code>available</code> state to be deleted.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeleteDBClusterSnapshot"
						}
					}
				},
				{
					"name": "POST Delete DB Cluster Snapshot",
					"value": "POST Delete DB Cluster Snapshot",
					"action": "POST Delete DB Cluster Snapshot",
					"description": "<p>Deletes a cluster snapshot. If the snapshot is being copied, the copy operation is terminated.</p> <note> <p>The cluster snapshot must be in the <code>available</code> state to be deleted.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeleteDBClusterSnapshot"
						}
					}
				},
				{
					"name": "GET Delete DB Instance",
					"value": "GET Delete DB Instance",
					"action": "GET Delete DB Instance",
					"description": "Deletes a previously provisioned instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeleteDBInstance"
						}
					}
				},
				{
					"name": "POST Delete DB Instance",
					"value": "POST Delete DB Instance",
					"action": "POST Delete DB Instance",
					"description": "Deletes a previously provisioned instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeleteDBInstance"
						}
					}
				},
				{
					"name": "GET Delete DB Subnet Group",
					"value": "GET Delete DB Subnet Group",
					"action": "GET Delete DB Subnet Group",
					"description": "<p>Deletes a subnet group.</p> <note> <p>The specified database subnet group must not be associated with any DB instances.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeleteDBSubnetGroup"
						}
					}
				},
				{
					"name": "POST Delete DB Subnet Group",
					"value": "POST Delete DB Subnet Group",
					"action": "POST Delete DB Subnet Group",
					"description": "<p>Deletes a subnet group.</p> <note> <p>The specified database subnet group must not be associated with any DB instances.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeleteDBSubnetGroup"
						}
					}
				},
				{
					"name": "GET Delete Event Subscription",
					"value": "GET Delete Event Subscription",
					"action": "GET Delete Event Subscription",
					"description": "Deletes an Amazon DocumentDB event notification subscription.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeleteEventSubscription"
						}
					}
				},
				{
					"name": "POST Delete Event Subscription",
					"value": "POST Delete Event Subscription",
					"action": "POST Delete Event Subscription",
					"description": "Deletes an Amazon DocumentDB event notification subscription.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeleteEventSubscription"
						}
					}
				},
				{
					"name": "GET Delete Global Cluster",
					"value": "GET Delete Global Cluster",
					"action": "GET Delete Global Cluster",
					"description": "<p>Deletes a global cluster. The primary and secondary clusters must already be detached or deleted before attempting to delete a global cluster.</p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeleteGlobalCluster"
						}
					}
				},
				{
					"name": "POST Delete Global Cluster",
					"value": "POST Delete Global Cluster",
					"action": "POST Delete Global Cluster",
					"description": "<p>Deletes a global cluster. The primary and secondary clusters must already be detached or deleted before attempting to delete a global cluster.</p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeleteGlobalCluster"
						}
					}
				},
				{
					"name": "GET Describe Certificates",
					"value": "GET Describe Certificates",
					"action": "GET Describe Certificates",
					"description": "Returns a list of certificate authority (CA) certificates provided by Amazon DocumentDB for this Amazon Web Services account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeCertificates"
						}
					}
				},
				{
					"name": "POST Describe Certificates",
					"value": "POST Describe Certificates",
					"action": "POST Describe Certificates",
					"description": "Returns a list of certificate authority (CA) certificates provided by Amazon DocumentDB for this Amazon Web Services account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeCertificates"
						}
					}
				},
				{
					"name": "GET Describe DB Cluster Parameter Groups",
					"value": "GET Describe DB Cluster Parameter Groups",
					"action": "GET Describe DB Cluster Parameter Groups",
					"description": "Returns a list of <code>DBClusterParameterGroup</code> descriptions. If a <code>DBClusterParameterGroupName</code> parameter is specified, the list contains only the description of the specified cluster parameter group. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeDBClusterParameterGroups"
						}
					}
				},
				{
					"name": "POST Describe DB Cluster Parameter Groups",
					"value": "POST Describe DB Cluster Parameter Groups",
					"action": "POST Describe DB Cluster Parameter Groups",
					"description": "Returns a list of <code>DBClusterParameterGroup</code> descriptions. If a <code>DBClusterParameterGroupName</code> parameter is specified, the list contains only the description of the specified cluster parameter group. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeDBClusterParameterGroups"
						}
					}
				},
				{
					"name": "GET Describe DB Cluster Parameters",
					"value": "GET Describe DB Cluster Parameters",
					"action": "GET Describe DB Cluster Parameters",
					"description": "Returns the detailed parameter list for a particular cluster parameter group.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeDBClusterParameters"
						}
					}
				},
				{
					"name": "POST Describe DB Cluster Parameters",
					"value": "POST Describe DB Cluster Parameters",
					"action": "POST Describe DB Cluster Parameters",
					"description": "Returns the detailed parameter list for a particular cluster parameter group.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeDBClusterParameters"
						}
					}
				},
				{
					"name": "GET Describe DB Cluster Snapshot Attributes",
					"value": "GET Describe DB Cluster Snapshot Attributes",
					"action": "GET Describe DB Cluster Snapshot Attributes",
					"description": "<p>Returns a list of cluster snapshot attribute names and values for a manual DB cluster snapshot.</p> <p>When you share snapshots with other Amazon Web Services accounts, <code>DescribeDBClusterSnapshotAttributes</code> returns the <code>restore</code> attribute and a list of IDs for the Amazon Web Services accounts that are authorized to copy or restore the manual cluster snapshot. If <code>all</code> is included in the list of values for the <code>restore</code> attribute, then the manual cluster snapshot is public and can be copied or restored by all Amazon Web Services accounts.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeDBClusterSnapshotAttributes"
						}
					}
				},
				{
					"name": "POST Describe DB Cluster Snapshot Attributes",
					"value": "POST Describe DB Cluster Snapshot Attributes",
					"action": "POST Describe DB Cluster Snapshot Attributes",
					"description": "<p>Returns a list of cluster snapshot attribute names and values for a manual DB cluster snapshot.</p> <p>When you share snapshots with other Amazon Web Services accounts, <code>DescribeDBClusterSnapshotAttributes</code> returns the <code>restore</code> attribute and a list of IDs for the Amazon Web Services accounts that are authorized to copy or restore the manual cluster snapshot. If <code>all</code> is included in the list of values for the <code>restore</code> attribute, then the manual cluster snapshot is public and can be copied or restored by all Amazon Web Services accounts.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeDBClusterSnapshotAttributes"
						}
					}
				},
				{
					"name": "GET Describe DB Cluster Snapshots",
					"value": "GET Describe DB Cluster Snapshots",
					"action": "GET Describe DB Cluster Snapshots",
					"description": "Returns information about cluster snapshots. This API operation supports pagination.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeDBClusterSnapshots"
						}
					}
				},
				{
					"name": "POST Describe DB Cluster Snapshots",
					"value": "POST Describe DB Cluster Snapshots",
					"action": "POST Describe DB Cluster Snapshots",
					"description": "Returns information about cluster snapshots. This API operation supports pagination.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeDBClusterSnapshots"
						}
					}
				},
				{
					"name": "GET Describe DB Clusters",
					"value": "GET Describe DB Clusters",
					"action": "GET Describe DB Clusters",
					"description": "Returns information about provisioned Amazon DocumentDB clusters. This API operation supports pagination. For certain management features such as cluster and instance lifecycle management, Amazon DocumentDB leverages operational technology that is shared with Amazon RDS and Amazon Neptune. Use the <code>filterName=engine,Values=docdb</code> filter parameter to return only Amazon DocumentDB clusters.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeDBClusters"
						}
					}
				},
				{
					"name": "POST Describe DB Clusters",
					"value": "POST Describe DB Clusters",
					"action": "POST Describe DB Clusters",
					"description": "Returns information about provisioned Amazon DocumentDB clusters. This API operation supports pagination. For certain management features such as cluster and instance lifecycle management, Amazon DocumentDB leverages operational technology that is shared with Amazon RDS and Amazon Neptune. Use the <code>filterName=engine,Values=docdb</code> filter parameter to return only Amazon DocumentDB clusters.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeDBClusters"
						}
					}
				},
				{
					"name": "GET Describe DB Engine Versions",
					"value": "GET Describe DB Engine Versions",
					"action": "GET Describe DB Engine Versions",
					"description": "Returns a list of the available engines.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeDBEngineVersions"
						}
					}
				},
				{
					"name": "POST Describe DB Engine Versions",
					"value": "POST Describe DB Engine Versions",
					"action": "POST Describe DB Engine Versions",
					"description": "Returns a list of the available engines.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeDBEngineVersions"
						}
					}
				},
				{
					"name": "GET Describe DB Instances",
					"value": "GET Describe DB Instances",
					"action": "GET Describe DB Instances",
					"description": "Returns information about provisioned Amazon DocumentDB instances. This API supports pagination.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeDBInstances"
						}
					}
				},
				{
					"name": "POST Describe DB Instances",
					"value": "POST Describe DB Instances",
					"action": "POST Describe DB Instances",
					"description": "Returns information about provisioned Amazon DocumentDB instances. This API supports pagination.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeDBInstances"
						}
					}
				},
				{
					"name": "GET Describe DB Subnet Groups",
					"value": "GET Describe DB Subnet Groups",
					"action": "GET Describe DB Subnet Groups",
					"description": "Returns a list of <code>DBSubnetGroup</code> descriptions. If a <code>DBSubnetGroupName</code> is specified, the list will contain only the descriptions of the specified <code>DBSubnetGroup</code>.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeDBSubnetGroups"
						}
					}
				},
				{
					"name": "POST Describe DB Subnet Groups",
					"value": "POST Describe DB Subnet Groups",
					"action": "POST Describe DB Subnet Groups",
					"description": "Returns a list of <code>DBSubnetGroup</code> descriptions. If a <code>DBSubnetGroupName</code> is specified, the list will contain only the descriptions of the specified <code>DBSubnetGroup</code>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeDBSubnetGroups"
						}
					}
				},
				{
					"name": "GET Describe Engine Default Cluster Parameters",
					"value": "GET Describe Engine Default Cluster Parameters",
					"action": "GET Describe Engine Default Cluster Parameters",
					"description": "Returns the default engine and system parameter information for the cluster database engine.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeEngineDefaultClusterParameters"
						}
					}
				},
				{
					"name": "POST Describe Engine Default Cluster Parameters",
					"value": "POST Describe Engine Default Cluster Parameters",
					"action": "POST Describe Engine Default Cluster Parameters",
					"description": "Returns the default engine and system parameter information for the cluster database engine.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeEngineDefaultClusterParameters"
						}
					}
				},
				{
					"name": "GET Describe Event Categories",
					"value": "GET Describe Event Categories",
					"action": "GET Describe Event Categories",
					"description": "Displays a list of categories for all event source types, or, if specified, for a specified source type. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeEventCategories"
						}
					}
				},
				{
					"name": "POST Describe Event Categories",
					"value": "POST Describe Event Categories",
					"action": "POST Describe Event Categories",
					"description": "Displays a list of categories for all event source types, or, if specified, for a specified source type. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeEventCategories"
						}
					}
				},
				{
					"name": "GET Describe Event Subscriptions",
					"value": "GET Describe Event Subscriptions",
					"action": "GET Describe Event Subscriptions",
					"description": "<p>Lists all the subscription descriptions for a customer account. The description for a subscription includes <code>SubscriptionName</code>, <code>SNSTopicARN</code>, <code>CustomerID</code>, <code>SourceType</code>, <code>SourceID</code>, <code>CreationTime</code>, and <code>Status</code>.</p> <p>If you specify a <code>SubscriptionName</code>, lists the description for that subscription.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeEventSubscriptions"
						}
					}
				},
				{
					"name": "POST Describe Event Subscriptions",
					"value": "POST Describe Event Subscriptions",
					"action": "POST Describe Event Subscriptions",
					"description": "<p>Lists all the subscription descriptions for a customer account. The description for a subscription includes <code>SubscriptionName</code>, <code>SNSTopicARN</code>, <code>CustomerID</code>, <code>SourceType</code>, <code>SourceID</code>, <code>CreationTime</code>, and <code>Status</code>.</p> <p>If you specify a <code>SubscriptionName</code>, lists the description for that subscription.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeEventSubscriptions"
						}
					}
				},
				{
					"name": "GET Describe Events",
					"value": "GET Describe Events",
					"action": "GET Describe Events",
					"description": "Returns events related to instances, security groups, snapshots, and DB parameter groups for the past 14 days. You can obtain events specific to a particular DB instance, security group, snapshot, or parameter group by providing the name as a parameter. By default, the events of the past hour are returned.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeEvents"
						}
					}
				},
				{
					"name": "POST Describe Events",
					"value": "POST Describe Events",
					"action": "POST Describe Events",
					"description": "Returns events related to instances, security groups, snapshots, and DB parameter groups for the past 14 days. You can obtain events specific to a particular DB instance, security group, snapshot, or parameter group by providing the name as a parameter. By default, the events of the past hour are returned.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeEvents"
						}
					}
				},
				{
					"name": "GET Describe Global Clusters",
					"value": "GET Describe Global Clusters",
					"action": "GET Describe Global Clusters",
					"description": "<p>Returns information about Amazon DocumentDB global clusters. This API supports pagination.</p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeGlobalClusters"
						}
					}
				},
				{
					"name": "POST Describe Global Clusters",
					"value": "POST Describe Global Clusters",
					"action": "POST Describe Global Clusters",
					"description": "<p>Returns information about Amazon DocumentDB global clusters. This API supports pagination.</p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeGlobalClusters"
						}
					}
				},
				{
					"name": "GET Describe Orderable DB Instance Options",
					"value": "GET Describe Orderable DB Instance Options",
					"action": "GET Describe Orderable DB Instance Options",
					"description": "Returns a list of orderable instance options for the specified engine.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeOrderableDBInstanceOptions"
						}
					}
				},
				{
					"name": "POST Describe Orderable DB Instance Options",
					"value": "POST Describe Orderable DB Instance Options",
					"action": "POST Describe Orderable DB Instance Options",
					"description": "Returns a list of orderable instance options for the specified engine.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeOrderableDBInstanceOptions"
						}
					}
				},
				{
					"name": "GET Describe Pending Maintenance Actions",
					"value": "GET Describe Pending Maintenance Actions",
					"action": "GET Describe Pending Maintenance Actions",
					"description": "Returns a list of resources (for example, instances) that have at least one pending maintenance action.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribePendingMaintenanceActions"
						}
					}
				},
				{
					"name": "POST Describe Pending Maintenance Actions",
					"value": "POST Describe Pending Maintenance Actions",
					"action": "POST Describe Pending Maintenance Actions",
					"description": "Returns a list of resources (for example, instances) that have at least one pending maintenance action.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribePendingMaintenanceActions"
						}
					}
				},
				{
					"name": "GET Failover DB Cluster",
					"value": "GET Failover DB Cluster",
					"action": "GET Failover DB Cluster",
					"description": "<p>Forces a failover for a cluster.</p> <p>A failover for a cluster promotes one of the Amazon DocumentDB replicas (read-only instances) in the cluster to be the primary instance (the cluster writer).</p> <p>If the primary instance fails, Amazon DocumentDB automatically fails over to an Amazon DocumentDB replica, if one exists. You can force a failover when you want to simulate a failure of a primary instance for testing.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=FailoverDBCluster"
						}
					}
				},
				{
					"name": "POST Failover DB Cluster",
					"value": "POST Failover DB Cluster",
					"action": "POST Failover DB Cluster",
					"description": "<p>Forces a failover for a cluster.</p> <p>A failover for a cluster promotes one of the Amazon DocumentDB replicas (read-only instances) in the cluster to be the primary instance (the cluster writer).</p> <p>If the primary instance fails, Amazon DocumentDB automatically fails over to an Amazon DocumentDB replica, if one exists. You can force a failover when you want to simulate a failure of a primary instance for testing.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=FailoverDBCluster"
						}
					}
				},
				{
					"name": "GET List Tags For Resource",
					"value": "GET List Tags For Resource",
					"action": "GET List Tags For Resource",
					"description": "Lists all tags on an Amazon DocumentDB resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ListTagsForResource"
						}
					}
				},
				{
					"name": "POST List Tags For Resource",
					"value": "POST List Tags For Resource",
					"action": "POST List Tags For Resource",
					"description": "Lists all tags on an Amazon DocumentDB resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ListTagsForResource"
						}
					}
				},
				{
					"name": "GET Modify DB Cluster",
					"value": "GET Modify DB Cluster",
					"action": "GET Modify DB Cluster",
					"description": "Modifies a setting for an Amazon DocumentDB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ModifyDBCluster"
						}
					}
				},
				{
					"name": "POST Modify DB Cluster",
					"value": "POST Modify DB Cluster",
					"action": "POST Modify DB Cluster",
					"description": "Modifies a setting for an Amazon DocumentDB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ModifyDBCluster"
						}
					}
				},
				{
					"name": "GET Modify DB Cluster Parameter Group",
					"value": "GET Modify DB Cluster Parameter Group",
					"action": "GET Modify DB Cluster Parameter Group",
					"description": "<p> Modifies the parameters of a cluster parameter group. To modify more than one parameter, submit a list of the following: <code>ParameterName</code>, <code>ParameterValue</code>, and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request. </p> <note> <p>Changes to dynamic parameters are applied immediately. Changes to static parameters require a reboot or maintenance window before the change can take effect.</p> </note> <important> <p>After you create a cluster parameter group, you should wait at least 5 minutes before creating your first cluster that uses that cluster parameter group as the default parameter group. This allows Amazon DocumentDB to fully complete the create action before the parameter group is used as the default for a new cluster. This step is especially important for parameters that are critical when creating the default database for a cluster, such as the character set for the default database defined by the <code>character_set_database</code> parameter.</p> </important>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ModifyDBClusterParameterGroup"
						}
					}
				},
				{
					"name": "POST Modify DB Cluster Parameter Group",
					"value": "POST Modify DB Cluster Parameter Group",
					"action": "POST Modify DB Cluster Parameter Group",
					"description": "<p> Modifies the parameters of a cluster parameter group. To modify more than one parameter, submit a list of the following: <code>ParameterName</code>, <code>ParameterValue</code>, and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request. </p> <note> <p>Changes to dynamic parameters are applied immediately. Changes to static parameters require a reboot or maintenance window before the change can take effect.</p> </note> <important> <p>After you create a cluster parameter group, you should wait at least 5 minutes before creating your first cluster that uses that cluster parameter group as the default parameter group. This allows Amazon DocumentDB to fully complete the create action before the parameter group is used as the default for a new cluster. This step is especially important for parameters that are critical when creating the default database for a cluster, such as the character set for the default database defined by the <code>character_set_database</code> parameter.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ModifyDBClusterParameterGroup"
						}
					}
				},
				{
					"name": "GET Modify DB Cluster Snapshot Attribute",
					"value": "GET Modify DB Cluster Snapshot Attribute",
					"action": "GET Modify DB Cluster Snapshot Attribute",
					"description": "<p>Adds an attribute and values to, or removes an attribute and values from, a manual cluster snapshot.</p> <p>To share a manual cluster snapshot with other Amazon Web Services accounts, specify <code>restore</code> as the <code>AttributeName</code>, and use the <code>ValuesToAdd</code> parameter to add a list of IDs of the Amazon Web Services accounts that are authorized to restore the manual cluster snapshot. Use the value <code>all</code> to make the manual cluster snapshot public, which means that it can be copied or restored by all Amazon Web Services accounts. Do not add the <code>all</code> value for any manual cluster snapshots that contain private information that you don't want available to all Amazon Web Services accounts. If a manual cluster snapshot is encrypted, it can be shared, but only by specifying a list of authorized Amazon Web Services account IDs for the <code>ValuesToAdd</code> parameter. You can't use <code>all</code> as a value for that parameter in this case.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ModifyDBClusterSnapshotAttribute"
						}
					}
				},
				{
					"name": "POST Modify DB Cluster Snapshot Attribute",
					"value": "POST Modify DB Cluster Snapshot Attribute",
					"action": "POST Modify DB Cluster Snapshot Attribute",
					"description": "<p>Adds an attribute and values to, or removes an attribute and values from, a manual cluster snapshot.</p> <p>To share a manual cluster snapshot with other Amazon Web Services accounts, specify <code>restore</code> as the <code>AttributeName</code>, and use the <code>ValuesToAdd</code> parameter to add a list of IDs of the Amazon Web Services accounts that are authorized to restore the manual cluster snapshot. Use the value <code>all</code> to make the manual cluster snapshot public, which means that it can be copied or restored by all Amazon Web Services accounts. Do not add the <code>all</code> value for any manual cluster snapshots that contain private information that you don't want available to all Amazon Web Services accounts. If a manual cluster snapshot is encrypted, it can be shared, but only by specifying a list of authorized Amazon Web Services account IDs for the <code>ValuesToAdd</code> parameter. You can't use <code>all</code> as a value for that parameter in this case.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ModifyDBClusterSnapshotAttribute"
						}
					}
				},
				{
					"name": "GET Modify DB Instance",
					"value": "GET Modify DB Instance",
					"action": "GET Modify DB Instance",
					"description": "Modifies settings for an instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ModifyDBInstance"
						}
					}
				},
				{
					"name": "POST Modify DB Instance",
					"value": "POST Modify DB Instance",
					"action": "POST Modify DB Instance",
					"description": "Modifies settings for an instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ModifyDBInstance"
						}
					}
				},
				{
					"name": "GET Modify DB Subnet Group",
					"value": "GET Modify DB Subnet Group",
					"action": "GET Modify DB Subnet Group",
					"description": "Modifies an existing subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ModifyDBSubnetGroup"
						}
					}
				},
				{
					"name": "POST Modify DB Subnet Group",
					"value": "POST Modify DB Subnet Group",
					"action": "POST Modify DB Subnet Group",
					"description": "Modifies an existing subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ModifyDBSubnetGroup"
						}
					}
				},
				{
					"name": "GET Modify Event Subscription",
					"value": "GET Modify Event Subscription",
					"action": "GET Modify Event Subscription",
					"description": "Modifies an existing Amazon DocumentDB event notification subscription.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ModifyEventSubscription"
						}
					}
				},
				{
					"name": "POST Modify Event Subscription",
					"value": "POST Modify Event Subscription",
					"action": "POST Modify Event Subscription",
					"description": "Modifies an existing Amazon DocumentDB event notification subscription.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ModifyEventSubscription"
						}
					}
				},
				{
					"name": "GET Modify Global Cluster",
					"value": "GET Modify Global Cluster",
					"action": "GET Modify Global Cluster",
					"description": "<p>Modify a setting for an Amazon DocumentDB global cluster. You can change one or more configuration parameters (for example: deletion protection), or the global cluster identifier by specifying these parameters and the new values in the request.</p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ModifyGlobalCluster"
						}
					}
				},
				{
					"name": "POST Modify Global Cluster",
					"value": "POST Modify Global Cluster",
					"action": "POST Modify Global Cluster",
					"description": "<p>Modify a setting for an Amazon DocumentDB global cluster. You can change one or more configuration parameters (for example: deletion protection), or the global cluster identifier by specifying these parameters and the new values in the request.</p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ModifyGlobalCluster"
						}
					}
				},
				{
					"name": "GET Reboot DB Instance",
					"value": "GET Reboot DB Instance",
					"action": "GET Reboot DB Instance",
					"description": "<p>You might need to reboot your instance, usually for maintenance reasons. For example, if you make certain changes, or if you change the cluster parameter group that is associated with the instance, you must reboot the instance for the changes to take effect. </p> <p>Rebooting an instance restarts the database engine service. Rebooting an instance results in a momentary outage, during which the instance status is set to <i>rebooting</i>. </p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=RebootDBInstance"
						}
					}
				},
				{
					"name": "POST Reboot DB Instance",
					"value": "POST Reboot DB Instance",
					"action": "POST Reboot DB Instance",
					"description": "<p>You might need to reboot your instance, usually for maintenance reasons. For example, if you make certain changes, or if you change the cluster parameter group that is associated with the instance, you must reboot the instance for the changes to take effect. </p> <p>Rebooting an instance restarts the database engine service. Rebooting an instance results in a momentary outage, during which the instance status is set to <i>rebooting</i>. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=RebootDBInstance"
						}
					}
				},
				{
					"name": "GET Remove From Global Cluster",
					"value": "GET Remove From Global Cluster",
					"action": "GET Remove From Global Cluster",
					"description": "<p>Detaches an Amazon DocumentDB secondary cluster from a global cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary in a different region. </p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=RemoveFromGlobalCluster"
						}
					}
				},
				{
					"name": "POST Remove From Global Cluster",
					"value": "POST Remove From Global Cluster",
					"action": "POST Remove From Global Cluster",
					"description": "<p>Detaches an Amazon DocumentDB secondary cluster from a global cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary in a different region. </p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=RemoveFromGlobalCluster"
						}
					}
				},
				{
					"name": "GET Remove Source Identifier From Subscription",
					"value": "GET Remove Source Identifier From Subscription",
					"action": "GET Remove Source Identifier From Subscription",
					"description": "Removes a source identifier from an existing Amazon DocumentDB event notification subscription.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=RemoveSourceIdentifierFromSubscription"
						}
					}
				},
				{
					"name": "POST Remove Source Identifier From Subscription",
					"value": "POST Remove Source Identifier From Subscription",
					"action": "POST Remove Source Identifier From Subscription",
					"description": "Removes a source identifier from an existing Amazon DocumentDB event notification subscription.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=RemoveSourceIdentifierFromSubscription"
						}
					}
				},
				{
					"name": "GET Remove Tags From Resource",
					"value": "GET Remove Tags From Resource",
					"action": "GET Remove Tags From Resource",
					"description": "Removes metadata tags from an Amazon DocumentDB resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=RemoveTagsFromResource"
						}
					}
				},
				{
					"name": "POST Remove Tags From Resource",
					"value": "POST Remove Tags From Resource",
					"action": "POST Remove Tags From Resource",
					"description": "Removes metadata tags from an Amazon DocumentDB resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=RemoveTagsFromResource"
						}
					}
				},
				{
					"name": "GET Reset DB Cluster Parameter Group",
					"value": "GET Reset DB Cluster Parameter Group",
					"action": "GET Reset DB Cluster Parameter Group",
					"description": "<p> Modifies the parameters of a cluster parameter group to the default value. To reset specific parameters, submit a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. To reset the entire cluster parameter group, specify the <code>DBClusterParameterGroupName</code> and <code>ResetAllParameters</code> parameters. </p> <p> When you reset the entire group, dynamic parameters are updated immediately and static parameters are set to <code>pending-reboot</code> to take effect on the next DB instance reboot.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ResetDBClusterParameterGroup"
						}
					}
				},
				{
					"name": "POST Reset DB Cluster Parameter Group",
					"value": "POST Reset DB Cluster Parameter Group",
					"action": "POST Reset DB Cluster Parameter Group",
					"description": "<p> Modifies the parameters of a cluster parameter group to the default value. To reset specific parameters, submit a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. To reset the entire cluster parameter group, specify the <code>DBClusterParameterGroupName</code> and <code>ResetAllParameters</code> parameters. </p> <p> When you reset the entire group, dynamic parameters are updated immediately and static parameters are set to <code>pending-reboot</code> to take effect on the next DB instance reboot.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ResetDBClusterParameterGroup"
						}
					}
				},
				{
					"name": "GET Restore DB Cluster From Snapshot",
					"value": "GET Restore DB Cluster From Snapshot",
					"action": "GET Restore DB Cluster From Snapshot",
					"description": "<p>Creates a new cluster from a snapshot or cluster snapshot.</p> <p>If a snapshot is specified, the target cluster is created from the source DB snapshot with a default configuration and default security group.</p> <p>If a cluster snapshot is specified, the target cluster is created from the source cluster restore point with the same configuration as the original source DB cluster, except that the new cluster is created with the default security group.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=RestoreDBClusterFromSnapshot"
						}
					}
				},
				{
					"name": "POST Restore DB Cluster From Snapshot",
					"value": "POST Restore DB Cluster From Snapshot",
					"action": "POST Restore DB Cluster From Snapshot",
					"description": "<p>Creates a new cluster from a snapshot or cluster snapshot.</p> <p>If a snapshot is specified, the target cluster is created from the source DB snapshot with a default configuration and default security group.</p> <p>If a cluster snapshot is specified, the target cluster is created from the source cluster restore point with the same configuration as the original source DB cluster, except that the new cluster is created with the default security group.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=RestoreDBClusterFromSnapshot"
						}
					}
				},
				{
					"name": "GET Restore DB Cluster To Point In Time",
					"value": "GET Restore DB Cluster To Point In Time",
					"action": "GET Restore DB Cluster To Point In Time",
					"description": "Restores a cluster to an arbitrary point in time. Users can restore to any point in time before <code>LatestRestorableTime</code> for up to <code>BackupRetentionPeriod</code> days. The target cluster is created from the source cluster with the same configuration as the original cluster, except that the new cluster is created with the default security group. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=RestoreDBClusterToPointInTime"
						}
					}
				},
				{
					"name": "POST Restore DB Cluster To Point In Time",
					"value": "POST Restore DB Cluster To Point In Time",
					"action": "POST Restore DB Cluster To Point In Time",
					"description": "Restores a cluster to an arbitrary point in time. Users can restore to any point in time before <code>LatestRestorableTime</code> for up to <code>BackupRetentionPeriod</code> days. The target cluster is created from the source cluster with the same configuration as the original cluster, except that the new cluster is created with the default security group. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=RestoreDBClusterToPointInTime"
						}
					}
				},
				{
					"name": "GET Start DB Cluster",
					"value": "GET Start DB Cluster",
					"action": "GET Start DB Cluster",
					"description": "Restarts the stopped cluster that is specified by <code>DBClusterIdentifier</code>. For more information, see <a href=\"https://docs.aws.amazon.com/documentdb/latest/developerguide/db-cluster-stop-start.html\">Stopping and Starting an Amazon DocumentDB Cluster</a>.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=StartDBCluster"
						}
					}
				},
				{
					"name": "POST Start DB Cluster",
					"value": "POST Start DB Cluster",
					"action": "POST Start DB Cluster",
					"description": "Restarts the stopped cluster that is specified by <code>DBClusterIdentifier</code>. For more information, see <a href=\"https://docs.aws.amazon.com/documentdb/latest/developerguide/db-cluster-stop-start.html\">Stopping and Starting an Amazon DocumentDB Cluster</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=StartDBCluster"
						}
					}
				},
				{
					"name": "GET Stop DB Cluster",
					"value": "GET Stop DB Cluster",
					"action": "GET Stop DB Cluster",
					"description": "Stops the running cluster that is specified by <code>DBClusterIdentifier</code>. The cluster must be in the <i>available</i> state. For more information, see <a href=\"https://docs.aws.amazon.com/documentdb/latest/developerguide/db-cluster-stop-start.html\">Stopping and Starting an Amazon DocumentDB Cluster</a>.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=StopDBCluster"
						}
					}
				},
				{
					"name": "POST Stop DB Cluster",
					"value": "POST Stop DB Cluster",
					"action": "POST Stop DB Cluster",
					"description": "Stops the running cluster that is specified by <code>DBClusterIdentifier</code>. The cluster must be in the <i>available</i> state. For more information, see <a href=\"https://docs.aws.amazon.com/documentdb/latest/developerguide/db-cluster-stop-start.html\">Stopping and Starting an Amazon DocumentDB Cluster</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=StopDBCluster"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /#Action=AddSourceIdentifierToSubscription",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Add Source Identifier To Subscription"
					]
				}
			}
		},
		{
			"displayName": "Subscription Name",
			"name": "SubscriptionName",
			"required": true,
			"description": "The name of the Amazon DocumentDB event notification subscription that you want to add a source identifier to.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SubscriptionName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Add Source Identifier To Subscription"
					]
				}
			}
		},
		{
			"displayName": "Source Identifier",
			"name": "SourceIdentifier",
			"required": true,
			"description": "<p>The identifier of the event source to be added:</p> <ul> <li> <p>If the source type is an instance, a <code>DBInstanceIdentifier</code> must be provided.</p> </li> <li> <p>If the source type is a security group, a <code>DBSecurityGroupName</code> must be provided.</p> </li> <li> <p>If the source type is a parameter group, a <code>DBParameterGroupName</code> must be provided.</p> </li> <li> <p>If the source type is a snapshot, a <code>DBSnapshotIdentifier</code> must be provided.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SourceIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Add Source Identifier To Subscription"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "AddSourceIdentifierToSubscription",
			"type": "options",
			"options": [
				{
					"name": "Add Source Identifier To Subscription",
					"value": "AddSourceIdentifierToSubscription"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Add Source Identifier To Subscription"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Add Source Identifier To Subscription"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Add Source Identifier To Subscription"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=AddSourceIdentifierToSubscription",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Add Source Identifier To Subscription"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "AddSourceIdentifierToSubscription",
			"type": "options",
			"options": [
				{
					"name": "Add Source Identifier To Subscription",
					"value": "AddSourceIdentifierToSubscription"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Add Source Identifier To Subscription"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Add Source Identifier To Subscription"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=AddSourceIdentifierToSubscription<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Add Source Identifier To Subscription"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Add Source Identifier To Subscription"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=AddTagsToResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Add Tags To Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Name",
			"name": "ResourceName",
			"required": true,
			"description": "The Amazon DocumentDB resource that the tags are added to. This value is an Amazon Resource Name .",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ResourceName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Add Tags To Resource"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"required": true,
			"description": "The tags to be assigned to the Amazon DocumentDB resource.",
			"default": "[\n  {\n    \"Key\": {},\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Add Tags To Resource"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "AddTagsToResource",
			"type": "options",
			"options": [
				{
					"name": "Add Tags To Resource",
					"value": "AddTagsToResource"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Add Tags To Resource"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Add Tags To Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Add Tags To Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=AddTagsToResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Add Tags To Resource"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "AddTagsToResource",
			"type": "options",
			"options": [
				{
					"name": "Add Tags To Resource",
					"value": "AddTagsToResource"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Add Tags To Resource"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Add Tags To Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=AddTagsToResource<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Add Tags To Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Add Tags To Resource"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ApplyPendingMaintenanceAction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Apply Pending Maintenance Action"
					]
				}
			}
		},
		{
			"displayName": "Resource Identifier",
			"name": "ResourceIdentifier",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the resource that the pending maintenance action applies to.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ResourceIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Apply Pending Maintenance Action"
					]
				}
			}
		},
		{
			"displayName": "Apply Action",
			"name": "ApplyAction",
			"required": true,
			"description": "<p>The pending maintenance action to apply to this resource.</p> <p>Valid values: <code>system-update</code>, <code>db-upgrade</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ApplyAction",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Apply Pending Maintenance Action"
					]
				}
			}
		},
		{
			"displayName": "Opt In Type",
			"name": "OptInType",
			"required": true,
			"description": "<p>A value that specifies the type of opt-in request or undoes an opt-in request. An opt-in request of type <code>immediate</code> can't be undone.</p> <p>Valid values:</p> <ul> <li> <p> <code>immediate</code> - Apply the maintenance action immediately.</p> </li> <li> <p> <code>next-maintenance</code> - Apply the maintenance action during the next maintenance window for the resource. </p> </li> <li> <p> <code>undo-opt-in</code> - Cancel any existing <code>next-maintenance</code> opt-in requests.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "OptInType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Apply Pending Maintenance Action"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ApplyPendingMaintenanceAction",
			"type": "options",
			"options": [
				{
					"name": "Apply Pending Maintenance Action",
					"value": "ApplyPendingMaintenanceAction"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Apply Pending Maintenance Action"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Apply Pending Maintenance Action"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Apply Pending Maintenance Action"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ApplyPendingMaintenanceAction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Apply Pending Maintenance Action"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ApplyPendingMaintenanceAction",
			"type": "options",
			"options": [
				{
					"name": "Apply Pending Maintenance Action",
					"value": "ApplyPendingMaintenanceAction"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Apply Pending Maintenance Action"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Apply Pending Maintenance Action"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ApplyPendingMaintenanceAction<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Apply Pending Maintenance Action"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Apply Pending Maintenance Action"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CopyDBClusterParameterGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Copy DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Source DB Cluster Parameter Group Identifier",
			"name": "SourceDBClusterParameterGroupIdentifier",
			"required": true,
			"description": "<p>The identifier or Amazon Resource Name (ARN) for the source cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid cluster parameter group.</p> </li> <li> <p>If the source cluster parameter group is in the same Amazon Web Services Region as the copy, specify a valid parameter group identifier; for example, <code>my-db-cluster-param-group</code>, or a valid ARN.</p> </li> <li> <p>If the source parameter group is in a different Amazon Web Services Region than the copy, specify a valid cluster parameter group ARN; for example, <code>arn:aws:rds:us-east-1:123456789012:sample-cluster:sample-parameter-group</code>.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SourceDBClusterParameterGroupIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Copy DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Target DB Cluster Parameter Group Identifier",
			"name": "TargetDBClusterParameterGroupIdentifier",
			"required": true,
			"description": "<p>The identifier for the copied cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank.</p> </li> <li> <p>Must contain from 1 to 255 letters, numbers, or hyphens. </p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens. </p> </li> </ul> <p>Example: <code>my-cluster-param-group1</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TargetDBClusterParameterGroupIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Copy DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Target DB Cluster Parameter Group Description",
			"name": "TargetDBClusterParameterGroupDescription",
			"required": true,
			"description": "A description for the copied cluster parameter group.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TargetDBClusterParameterGroupDescription",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Copy DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "The tags that are to be assigned to the parameter group.",
			"default": "[\n  {\n    \"Key\": {},\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Copy DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CopyDBClusterParameterGroup",
			"type": "options",
			"options": [
				{
					"name": "Copy DB Cluster Parameter Group",
					"value": "CopyDBClusterParameterGroup"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Copy DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Copy DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Copy DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CopyDBClusterParameterGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Copy DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CopyDBClusterParameterGroup",
			"type": "options",
			"options": [
				{
					"name": "Copy DB Cluster Parameter Group",
					"value": "CopyDBClusterParameterGroup"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Copy DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Copy DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CopyDBClusterParameterGroup<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Copy DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Copy DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CopyDBClusterSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Copy DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Source DB Cluster Snapshot Identifier",
			"name": "SourceDBClusterSnapshotIdentifier",
			"required": true,
			"description": "<p>The identifier of the cluster snapshot to copy. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid system snapshot in the <i>available</i> state.</p> </li> <li> <p>If the source snapshot is in the same Amazon Web Services Region as the copy, specify a valid snapshot identifier.</p> </li> <li> <p>If the source snapshot is in a different Amazon Web Services Region than the copy, specify a valid cluster snapshot ARN.</p> </li> </ul> <p>Example: <code>my-cluster-snapshot1</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SourceDBClusterSnapshotIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Copy DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Target DB Cluster Snapshot Identifier",
			"name": "TargetDBClusterSnapshotIdentifier",
			"required": true,
			"description": "<p>The identifier of the new cluster snapshot to create from the source cluster snapshot. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens. </p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens. </p> </li> </ul> <p>Example: <code>my-cluster-snapshot2</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TargetDBClusterSnapshotIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Copy DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Kms Key ID",
			"name": "KmsKeyId",
			"description": "<p>The KMS key ID for an encrypted cluster snapshot. The KMS key ID is the Amazon Resource Name (ARN), KMS key identifier, or the KMS key alias for the KMS encryption key. </p> <p>If you copy an encrypted cluster snapshot from your Amazon Web Services account, you can specify a value for <code>KmsKeyId</code> to encrypt the copy with a new KMS encryption key. If you don't specify a value for <code>KmsKeyId</code>, then the copy of the cluster snapshot is encrypted with the same KMS key as the source cluster snapshot.</p> <p>If you copy an encrypted cluster snapshot that is shared from another Amazon Web Services account, then you must specify a value for <code>KmsKeyId</code>.</p> <p>To copy an encrypted cluster snapshot to another Amazon Web Services Region, set <code>KmsKeyId</code> to the KMS key ID that you want to use to encrypt the copy of the cluster snapshot in the destination Region. KMS encryption keys are specific to the Amazon Web Services Region that they are created in, and you can't use encryption keys from one Amazon Web Services Region in another Amazon Web Services Region.</p> <p>If you copy an unencrypted cluster snapshot and specify a value for the <code>KmsKeyId</code> parameter, an error is returned.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "KmsKeyId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Copy DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Pre Signed URL",
			"name": "PreSignedUrl",
			"description": "<p>The URL that contains a Signature Version 4 signed request for the<code>CopyDBClusterSnapshot</code> API action in the Amazon Web Services Region that contains the source cluster snapshot to copy. You must use the <code>PreSignedUrl</code> parameter when copying a cluster snapshot from another Amazon Web Services Region.</p> <p>If you are using an Amazon Web Services SDK tool or the CLI, you can specify <code>SourceRegion</code> (or <code>--source-region</code> for the CLI) instead of specifying <code>PreSignedUrl</code> manually. Specifying <code>SourceRegion</code> autogenerates a pre-signed URL that is a valid request for the operation that can be executed in the source Amazon Web Services Region.</p> <p>The presigned URL must be a valid request for the <code>CopyDBClusterSnapshot</code> API action that can be executed in the source Amazon Web Services Region that contains the cluster snapshot to be copied. The presigned URL request must contain the following parameter values:</p> <ul> <li> <p> <code>SourceRegion</code> - The ID of the region that contains the snapshot to be copied.</p> </li> <li> <p> <code>SourceDBClusterSnapshotIdentifier</code> - The identifier for the the encrypted cluster snapshot to be copied. This identifier must be in the Amazon Resource Name (ARN) format for the source Amazon Web Services Region. For example, if you are copying an encrypted cluster snapshot from the us-east-1 Amazon Web Services Region, then your <code>SourceDBClusterSnapshotIdentifier</code> looks something like the following: <code>arn:aws:rds:us-east-1:12345678012:sample-cluster:sample-cluster-snapshot</code>.</p> </li> <li> <p> <code>TargetDBClusterSnapshotIdentifier</code> - The identifier for the new cluster snapshot to be created. This parameter isn't case sensitive.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PreSignedUrl",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Copy DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Copy Tags",
			"name": "CopyTags",
			"description": "Set to <code>true</code> to copy all tags from the source cluster snapshot to the target cluster snapshot, and otherwise <code>false</code>. The default is <code>false</code>.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "CopyTags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Copy DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "The tags to be assigned to the cluster snapshot.",
			"default": "[\n  {\n    \"Key\": {},\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Copy DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CopyDBClusterSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Copy DB Cluster Snapshot",
					"value": "CopyDBClusterSnapshot"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Copy DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Copy DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Copy DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CopyDBClusterSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Copy DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CopyDBClusterSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Copy DB Cluster Snapshot",
					"value": "CopyDBClusterSnapshot"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Copy DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Copy DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CopyDBClusterSnapshot<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Copy DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Copy DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CreateDBCluster",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Availability Zones",
			"name": "AvailabilityZones",
			"description": "A list of Amazon EC2 Availability Zones that instances in the cluster can be created in.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "AvailabilityZones",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Backup Retention Period",
			"name": "BackupRetentionPeriod",
			"description": "<p>The number of days for which automated backups are retained. You must specify a minimum value of 1.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 1 to 35.</p> </li> </ul>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "BackupRetentionPeriod",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Identifier",
			"name": "DBClusterIdentifier",
			"required": true,
			"description": "<p>The cluster identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens. </p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens. </p> </li> </ul> <p>Example: <code>my-cluster</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Parameter Group Name",
			"name": "DBClusterParameterGroupName",
			"description": "The name of the cluster parameter group to associate with this cluster.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterParameterGroupName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Vpc Security Group Ids",
			"name": "VpcSecurityGroupIds",
			"description": "A list of EC2 VPC security groups to associate with this cluster. ",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "VpcSecurityGroupIds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "DB Subnet Group Name",
			"name": "DBSubnetGroupName",
			"description": "<p>A subnet group to associate with this cluster.</p> <p>Constraints: Must match the name of an existing <code>DBSubnetGroup</code>. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBSubnetGroupName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Engine",
			"name": "Engine",
			"required": true,
			"description": "<p>The name of the database engine to be used for this cluster.</p> <p>Valid values: <code>docdb</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Engine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Engine Version",
			"name": "EngineVersion",
			"description": "The version number of the database engine to use. The <code>--engine-version</code> will default to the latest major engine version. For production workloads, we recommend explicitly declaring this parameter with the intended major engine version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EngineVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "Port",
			"description": "The port number on which the instances in the cluster accept connections.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Port",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Master Username",
			"name": "MasterUsername",
			"description": "<p>The name of the master user for the cluster.</p> <p>Constraints:</p> <ul> <li> <p>Must be from 1 to 63 letters or numbers.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot be a reserved word for the chosen database engine. </p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MasterUsername",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Master User Password",
			"name": "MasterUserPassword",
			"description": "<p>The password for the master database user. This password can contain any printable ASCII character except forward slash (/), double quote (\"), or the \"at\" symbol (@).</p> <p>Constraints: Must contain from 8 to 100 characters.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MasterUserPassword",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Preferred Backup Window",
			"name": "PreferredBackupWindow",
			"description": "<p>The daily time range during which automated backups are created if automated backups are enabled using the <code>BackupRetentionPeriod</code> parameter. </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region. </p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window. </p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PreferredBackupWindow",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Preferred Maintenance Window",
			"name": "PreferredMaintenanceWindow",
			"description": "<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week.</p> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Minimum 30-minute window.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PreferredMaintenanceWindow",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "The tags to be assigned to the cluster.",
			"default": "[\n  {\n    \"Key\": {},\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Storage Encrypted",
			"name": "StorageEncrypted",
			"description": "Specifies whether the cluster is encrypted.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "StorageEncrypted",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Kms Key ID",
			"name": "KmsKeyId",
			"description": "<p>The KMS key identifier for an encrypted cluster.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are creating a cluster using the same Amazon Web Services account that owns the KMS encryption key that is used to encrypt the new cluster, you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>If an encryption key is not specified in <code>KmsKeyId</code>: </p> <ul> <li> <p>If the <code>StorageEncrypted</code> parameter is <code>true</code>, Amazon DocumentDB uses your default encryption key. </p> </li> </ul> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Regions.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "KmsKeyId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Pre Signed URL",
			"name": "PreSignedUrl",
			"description": "Not currently supported. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PreSignedUrl",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Enable Cloudwatch Logs Exports",
			"name": "EnableCloudwatchLogsExports",
			"description": "A list of log types that need to be enabled for exporting to Amazon CloudWatch Logs. You can enable audit logs or profiler logs. For more information, see <a href=\"https://docs.aws.amazon.com/documentdb/latest/developerguide/event-auditing.html\"> Auditing Amazon DocumentDB Events</a> and <a href=\"https://docs.aws.amazon.com/documentdb/latest/developerguide/profiling.html\"> Profiling Amazon DocumentDB Operations</a>. ",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnableCloudwatchLogsExports",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Deletion Protection",
			"name": "DeletionProtection",
			"description": "Specifies whether this cluster can be deleted. If <code>DeletionProtection</code> is enabled, the cluster cannot be deleted unless it is modified and <code>DeletionProtection</code> is disabled. <code>DeletionProtection</code> protects clusters from being accidentally deleted.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "DeletionProtection",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Global Cluster Identifier",
			"name": "GlobalClusterIdentifier",
			"description": "The cluster identifier of the new global cluster.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "GlobalClusterIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateDBCluster",
			"type": "options",
			"options": [
				{
					"name": "Create DB Cluster",
					"value": "CreateDBCluster"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateDBCluster",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateDBCluster",
			"type": "options",
			"options": [
				{
					"name": "Create DB Cluster",
					"value": "CreateDBCluster"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateDBCluster<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CreateDBClusterParameterGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Parameter Group Name",
			"name": "DBClusterParameterGroupName",
			"required": true,
			"description": "<p>The name of the cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must not match the name of an existing <code>DBClusterParameterGroup</code>.</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterParameterGroupName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "DB Parameter Group Family",
			"name": "DBParameterGroupFamily",
			"required": true,
			"description": "The cluster parameter group family name.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBParameterGroupFamily",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"required": true,
			"description": "The description for the cluster parameter group.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Description",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "The tags to be assigned to the cluster parameter group.",
			"default": "[\n  {\n    \"Key\": {},\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateDBClusterParameterGroup",
			"type": "options",
			"options": [
				{
					"name": "Create DB Cluster Parameter Group",
					"value": "CreateDBClusterParameterGroup"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateDBClusterParameterGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateDBClusterParameterGroup",
			"type": "options",
			"options": [
				{
					"name": "Create DB Cluster Parameter Group",
					"value": "CreateDBClusterParameterGroup"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateDBClusterParameterGroup<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CreateDBClusterSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Snapshot Identifier",
			"name": "DBClusterSnapshotIdentifier",
			"required": true,
			"description": "<p>The identifier of the cluster snapshot. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens. </p> </li> </ul> <p>Example: <code>my-cluster-snapshot1</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterSnapshotIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Identifier",
			"name": "DBClusterIdentifier",
			"required": true,
			"description": "<p>The identifier of the cluster to create a snapshot for. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul> <p>Example: <code>my-cluster</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "The tags to be assigned to the cluster snapshot.",
			"default": "[\n  {\n    \"Key\": {},\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateDBClusterSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Create DB Cluster Snapshot",
					"value": "CreateDBClusterSnapshot"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateDBClusterSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateDBClusterSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Create DB Cluster Snapshot",
					"value": "CreateDBClusterSnapshot"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateDBClusterSnapshot<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CreateDBInstance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Instance"
					]
				}
			}
		},
		{
			"displayName": "DB Instance Identifier",
			"name": "DBInstanceIdentifier",
			"required": true,
			"description": "<p>The instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBInstanceIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Instance"
					]
				}
			}
		},
		{
			"displayName": "DB Instance Class",
			"name": "DBInstanceClass",
			"required": true,
			"description": "The compute and memory capacity of the instance; for example, <code>db.r5.large</code>. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBInstanceClass",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Engine",
			"name": "Engine",
			"required": true,
			"description": "<p>The name of the database engine to be used for this instance.</p> <p>Valid value: <code>docdb</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Engine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Availability Zone",
			"name": "AvailabilityZone",
			"description": "<p>The Amazon EC2 Availability Zone that the instance is created in. </p> <p>Default: A random, system-chosen Availability Zone in the endpoint's Amazon Web Services Region.</p> <p>Example: <code>us-east-1d</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "AvailabilityZone",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Preferred Maintenance Window",
			"name": "PreferredMaintenanceWindow",
			"description": "<p>The time range each week during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p> Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week. </p> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Minimum 30-minute window.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PreferredMaintenanceWindow",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Auto Minor Version Upgrade",
			"name": "AutoMinorVersionUpgrade",
			"description": "<p>This parameter does not apply to Amazon DocumentDB. Amazon DocumentDB does not perform minor version upgrades regardless of the value set.</p> <p>Default: <code>false</code> </p>",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "AutoMinorVersionUpgrade",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "The tags to be assigned to the instance. You can assign up to 10 tags to an instance.",
			"default": "[\n  {\n    \"Key\": {},\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Instance"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Identifier",
			"name": "DBClusterIdentifier",
			"required": true,
			"description": "The identifier of the cluster that the instance will belong to.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Copy Tags To Snapshot",
			"name": "CopyTagsToSnapshot",
			"description": "A value that indicates whether to copy tags from the DB instance to snapshots of the DB instance. By default, tags are not copied.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "CopyTagsToSnapshot",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Promotion Tier",
			"name": "PromotionTier",
			"description": "<p>A value that specifies the order in which an Amazon DocumentDB replica is promoted to the primary instance after a failure of the existing primary instance.</p> <p>Default: 1</p> <p>Valid values: 0-15</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PromotionTier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Enable Performance Insights",
			"name": "EnablePerformanceInsights",
			"description": "A value that indicates whether to enable Performance Insights for the DB Instance. For more information, see <a href=\"https://docs.aws.amazon.com/documentdb/latest/developerguide/performance-insights.html\">Using Amazon Performance Insights</a>.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnablePerformanceInsights",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Performance Insights KMS Key ID",
			"name": "PerformanceInsightsKMSKeyId",
			"description": "<p>The KMS key identifier for encryption of Performance Insights data.</p> <p>The KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you do not specify a value for PerformanceInsightsKMSKeyId, then Amazon DocumentDB uses your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services region.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PerformanceInsightsKMSKeyId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateDBInstance",
			"type": "options",
			"options": [
				{
					"name": "Create DB Instance",
					"value": "CreateDBInstance"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateDBInstance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateDBInstance",
			"type": "options",
			"options": [
				{
					"name": "Create DB Instance",
					"value": "CreateDBInstance"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateDBInstance<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Instance"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CreateDBSubnetGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "DB Subnet Group Name",
			"name": "DBSubnetGroupName",
			"required": true,
			"description": "<p>The name for the subnet group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 letters, numbers, periods, underscores, spaces, or hyphens. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBSubnetGroupName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "DB Subnet Group Description",
			"name": "DBSubnetGroupDescription",
			"required": true,
			"description": "The description for the subnet group.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBSubnetGroupDescription",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Subnet Ids",
			"name": "SubnetIds",
			"required": true,
			"description": "The Amazon EC2 subnet IDs for the subnet group.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "SubnetIds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "The tags to be assigned to the subnet group.",
			"default": "[\n  {\n    \"Key\": {},\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateDBSubnetGroup",
			"type": "options",
			"options": [
				{
					"name": "Create DB Subnet Group",
					"value": "CreateDBSubnetGroup"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateDBSubnetGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateDBSubnetGroup",
			"type": "options",
			"options": [
				{
					"name": "Create DB Subnet Group",
					"value": "CreateDBSubnetGroup"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateDBSubnetGroup<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CreateEventSubscription",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Subscription Name",
			"name": "SubscriptionName",
			"required": true,
			"description": "<p>The name of the subscription.</p> <p>Constraints: The name must be fewer than 255 characters.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SubscriptionName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Sns Topic Arn",
			"name": "SnsTopicArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the SNS topic created for event notification. Amazon SNS creates the ARN when you create a topic and subscribe to it.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SnsTopicArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Source Type",
			"name": "SourceType",
			"description": "<p>The type of source that is generating the events. For example, if you want to be notified of events generated by an instance, you would set this parameter to <code>db-instance</code>. If this value is not specified, all events are returned.</p> <p>Valid values: <code>db-instance</code>, <code>db-cluster</code>, <code>db-parameter-group</code>, <code>db-security-group</code>, <code>db-cluster-snapshot</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SourceType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Event Categories",
			"name": "EventCategories",
			"description": " A list of event categories for a <code>SourceType</code> that you want to subscribe to. ",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "EventCategories",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Source Ids",
			"name": "SourceIds",
			"description": "<p>The list of identifiers of the event sources for which events are returned. If not specified, then all sources are included in the response. An identifier must begin with a letter and must contain only ASCII letters, digits, and hyphens; it can't end with a hyphen or contain two consecutive hyphens.</p> <p>Constraints:</p> <ul> <li> <p>If <code>SourceIds</code> are provided, <code>SourceType</code> must also be provided.</p> </li> <li> <p>If the source type is an instance, a <code>DBInstanceIdentifier</code> must be provided.</p> </li> <li> <p>If the source type is a security group, a <code>DBSecurityGroupName</code> must be provided.</p> </li> <li> <p>If the source type is a parameter group, a <code>DBParameterGroupName</code> must be provided.</p> </li> <li> <p>If the source type is a snapshot, a <code>DBSnapshotIdentifier</code> must be provided.</p> </li> </ul>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "SourceIds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "Enabled",
			"description": " A Boolean value; set to <code>true</code> to activate the subscription, set to <code>false</code> to create the subscription but not active it. ",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "Enabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "The tags to be assigned to the event subscription.",
			"default": "[\n  {\n    \"Key\": {},\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateEventSubscription",
			"type": "options",
			"options": [
				{
					"name": "Create Event Subscription",
					"value": "CreateEventSubscription"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateEventSubscription",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateEventSubscription",
			"type": "options",
			"options": [
				{
					"name": "Create Event Subscription",
					"value": "CreateEventSubscription"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateEventSubscription<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CreateGlobalCluster",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Global Cluster Identifier",
			"name": "GlobalClusterIdentifier",
			"required": true,
			"description": "The cluster identifier of the new global cluster.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "GlobalClusterIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Source DB Cluster Identifier",
			"name": "SourceDBClusterIdentifier",
			"description": "The Amazon Resource Name (ARN) to use as the primary cluster of the global cluster. This parameter is optional.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SourceDBClusterIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Engine",
			"name": "Engine",
			"description": "The name of the database engine to be used for this cluster.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Engine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Engine Version",
			"name": "EngineVersion",
			"description": "The engine version of the global cluster.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EngineVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Deletion Protection",
			"name": "DeletionProtection",
			"description": "The deletion protection setting for the new global cluster. The global cluster can't be deleted when deletion protection is enabled. ",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "DeletionProtection",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Database Name",
			"name": "DatabaseName",
			"description": "The name for your database of up to 64 alpha-numeric characters. If you do not provide a name, Amazon DocumentDB will not create a database in the global cluster you are creating.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DatabaseName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Storage Encrypted",
			"name": "StorageEncrypted",
			"description": "The storage encryption setting for the new global cluster. ",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "StorageEncrypted",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateGlobalCluster",
			"type": "options",
			"options": [
				{
					"name": "Create Global Cluster",
					"value": "CreateGlobalCluster"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateGlobalCluster",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateGlobalCluster",
			"type": "options",
			"options": [
				{
					"name": "Create Global Cluster",
					"value": "CreateGlobalCluster"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateGlobalCluster<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeleteDBCluster",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Identifier",
			"name": "DBClusterIdentifier",
			"required": true,
			"description": "<p>The cluster identifier for the cluster to be deleted. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match an existing <code>DBClusterIdentifier</code>.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Skip Final Snapshot",
			"name": "SkipFinalSnapshot",
			"description": "<p> Determines whether a final cluster snapshot is created before the cluster is deleted. If <code>true</code> is specified, no cluster snapshot is created. If <code>false</code> is specified, a cluster snapshot is created before the DB cluster is deleted. </p> <note> <p>If <code>SkipFinalSnapshot</code> is <code>false</code>, you must specify a <code>FinalDBSnapshotIdentifier</code> parameter.</p> </note> <p>Default: <code>false</code> </p>",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "SkipFinalSnapshot",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Final DB Snapshot Identifier",
			"name": "FinalDBSnapshotIdentifier",
			"description": "<p> The cluster snapshot identifier of the new cluster snapshot created when <code>SkipFinalSnapshot</code> is set to <code>false</code>. </p> <note> <p> Specifying this parameter and also setting the <code>SkipFinalShapshot</code> parameter to <code>true</code> results in an error. </p> </note> <p>Constraints:</p> <ul> <li> <p>Must be from 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "FinalDBSnapshotIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteDBCluster",
			"type": "options",
			"options": [
				{
					"name": "Delete DB Cluster",
					"value": "DeleteDBCluster"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteDBCluster",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteDBCluster",
			"type": "options",
			"options": [
				{
					"name": "Delete DB Cluster",
					"value": "DeleteDBCluster"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteDBCluster<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeleteDBClusterParameterGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Parameter Group Name",
			"name": "DBClusterParameterGroupName",
			"required": true,
			"description": "<p>The name of the cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be the name of an existing cluster parameter group.</p> </li> <li> <p>You can't delete a default cluster parameter group.</p> </li> <li> <p>Cannot be associated with any clusters.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterParameterGroupName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteDBClusterParameterGroup",
			"type": "options",
			"options": [
				{
					"name": "Delete DB Cluster Parameter Group",
					"value": "DeleteDBClusterParameterGroup"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteDBClusterParameterGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteDBClusterParameterGroup",
			"type": "options",
			"options": [
				{
					"name": "Delete DB Cluster Parameter Group",
					"value": "DeleteDBClusterParameterGroup"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteDBClusterParameterGroup<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeleteDBClusterSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Snapshot Identifier",
			"name": "DBClusterSnapshotIdentifier",
			"required": true,
			"description": "<p>The identifier of the cluster snapshot to delete.</p> <p>Constraints: Must be the name of an existing cluster snapshot in the <code>available</code> state.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterSnapshotIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteDBClusterSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Delete DB Cluster Snapshot",
					"value": "DeleteDBClusterSnapshot"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteDBClusterSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteDBClusterSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Delete DB Cluster Snapshot",
					"value": "DeleteDBClusterSnapshot"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteDBClusterSnapshot<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Cluster Snapshot"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeleteDBInstance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Instance"
					]
				}
			}
		},
		{
			"displayName": "DB Instance Identifier",
			"name": "DBInstanceIdentifier",
			"required": true,
			"description": "<p>The instance identifier for the instance to be deleted. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the name of an existing instance.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBInstanceIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteDBInstance",
			"type": "options",
			"options": [
				{
					"name": "Delete DB Instance",
					"value": "DeleteDBInstance"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteDBInstance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteDBInstance",
			"type": "options",
			"options": [
				{
					"name": "Delete DB Instance",
					"value": "DeleteDBInstance"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteDBInstance<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Instance"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeleteDBSubnetGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "DB Subnet Group Name",
			"name": "DBSubnetGroupName",
			"required": true,
			"description": "<p>The name of the database subnet group to delete.</p> <note> <p>You can't delete the default subnet group.</p> </note> <p>Constraints:</p> <p>Must match the name of an existing <code>DBSubnetGroup</code>. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBSubnetGroupName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteDBSubnetGroup",
			"type": "options",
			"options": [
				{
					"name": "Delete DB Subnet Group",
					"value": "DeleteDBSubnetGroup"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteDBSubnetGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteDBSubnetGroup",
			"type": "options",
			"options": [
				{
					"name": "Delete DB Subnet Group",
					"value": "DeleteDBSubnetGroup"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteDBSubnetGroup<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeleteEventSubscription",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Subscription Name",
			"name": "SubscriptionName",
			"required": true,
			"description": "The name of the Amazon DocumentDB event notification subscription that you want to delete.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SubscriptionName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteEventSubscription",
			"type": "options",
			"options": [
				{
					"name": "Delete Event Subscription",
					"value": "DeleteEventSubscription"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteEventSubscription",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteEventSubscription",
			"type": "options",
			"options": [
				{
					"name": "Delete Event Subscription",
					"value": "DeleteEventSubscription"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteEventSubscription<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeleteGlobalCluster",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Global Cluster Identifier",
			"name": "GlobalClusterIdentifier",
			"required": true,
			"description": "The cluster identifier of the global cluster being deleted.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "GlobalClusterIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteGlobalCluster",
			"type": "options",
			"options": [
				{
					"name": "Delete Global Cluster",
					"value": "DeleteGlobalCluster"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteGlobalCluster",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteGlobalCluster",
			"type": "options",
			"options": [
				{
					"name": "Delete Global Cluster",
					"value": "DeleteGlobalCluster"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteGlobalCluster<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeCertificates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Certificates"
					]
				}
			}
		},
		{
			"displayName": "Certificate Identifier",
			"name": "CertificateIdentifier",
			"description": "<p>The user-supplied certificate identifier. If this parameter is specified, information for only the specified certificate is returned. If this parameter is omitted, a list of up to <code>MaxRecords</code> certificates is returned. This parameter is not case sensitive.</p> <p>Constraints</p> <ul> <li> <p>Must match an existing <code>CertificateIdentifier</code>.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "CertificateIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Certificates"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"description": "This parameter is not currently supported.",
			"default": "[\n  {\n    \"Name\": {},\n    \"Values\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Certificates"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints:</p> <ul> <li> <p>Minimum: 20</p> </li> <li> <p>Maximum: 100</p> </li> </ul>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Certificates"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "An optional pagination token provided by a previous <code>DescribeCertificates</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Certificates"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeCertificates",
			"type": "options",
			"options": [
				{
					"name": "Describe Certificates",
					"value": "DescribeCertificates"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Certificates"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Certificates"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Certificates"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeCertificates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Certificates"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Certificates"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Certificates"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeCertificates",
			"type": "options",
			"options": [
				{
					"name": "Describe Certificates",
					"value": "DescribeCertificates"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Certificates"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Certificates"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeCertificates<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Certificates"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Certificates"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeDBClusterParameterGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Parameter Groups"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Parameter Group Name",
			"name": "DBClusterParameterGroupName",
			"description": "<p>The name of a specific cluster parameter group to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the name of an existing <code>DBClusterParameterGroup</code>.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterParameterGroupName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Parameter Groups"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"description": "This parameter is not currently supported.",
			"default": "[\n  {\n    \"Name\": {},\n    \"Values\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Parameter Groups"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Parameter Groups"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Parameter Groups"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeDBClusterParameterGroups",
			"type": "options",
			"options": [
				{
					"name": "Describe DB Cluster Parameter Groups",
					"value": "DescribeDBClusterParameterGroups"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Parameter Groups"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Parameter Groups"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Parameter Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeDBClusterParameterGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Parameter Groups"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Parameter Groups"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Parameter Groups"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeDBClusterParameterGroups",
			"type": "options",
			"options": [
				{
					"name": "Describe DB Cluster Parameter Groups",
					"value": "DescribeDBClusterParameterGroups"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Parameter Groups"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Parameter Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeDBClusterParameterGroups<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Parameter Groups"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Parameter Groups"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeDBClusterParameters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Parameter Group Name",
			"name": "DBClusterParameterGroupName",
			"required": true,
			"description": "<p>The name of a specific cluster parameter group to return parameter details for.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the name of an existing <code>DBClusterParameterGroup</code>.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterParameterGroupName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "Source",
			"name": "Source",
			"description": " A value that indicates to return only parameters for a specific source. Parameter sources can be <code>engine</code>, <code>service</code>, or <code>customer</code>. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Source",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"description": "This parameter is not currently supported.",
			"default": "[\n  {\n    \"Name\": {},\n    \"Values\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeDBClusterParameters",
			"type": "options",
			"options": [
				{
					"name": "Describe DB Cluster Parameters",
					"value": "DescribeDBClusterParameters"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeDBClusterParameters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeDBClusterParameters",
			"type": "options",
			"options": [
				{
					"name": "Describe DB Cluster Parameters",
					"value": "DescribeDBClusterParameters"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeDBClusterParameters<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeDBClusterSnapshotAttributes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Snapshot Attributes"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Snapshot Identifier",
			"name": "DBClusterSnapshotIdentifier",
			"required": true,
			"description": "The identifier for the cluster snapshot to describe the attributes for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterSnapshotIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Snapshot Attributes"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeDBClusterSnapshotAttributes",
			"type": "options",
			"options": [
				{
					"name": "Describe DB Cluster Snapshot Attributes",
					"value": "DescribeDBClusterSnapshotAttributes"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Snapshot Attributes"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Snapshot Attributes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Snapshot Attributes"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeDBClusterSnapshotAttributes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Snapshot Attributes"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeDBClusterSnapshotAttributes",
			"type": "options",
			"options": [
				{
					"name": "Describe DB Cluster Snapshot Attributes",
					"value": "DescribeDBClusterSnapshotAttributes"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Snapshot Attributes"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Snapshot Attributes"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeDBClusterSnapshotAttributes<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Snapshot Attributes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Snapshot Attributes"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeDBClusterSnapshots",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Snapshots"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Identifier",
			"name": "DBClusterIdentifier",
			"description": "<p>The ID of the cluster to retrieve the list of cluster snapshots for. This parameter can't be used with the <code>DBClusterSnapshotIdentifier</code> parameter. This parameter is not case sensitive. </p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Snapshots"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Snapshot Identifier",
			"name": "DBClusterSnapshotIdentifier",
			"description": "<p>A specific cluster snapshot identifier to describe. This parameter can't be used with the <code>DBClusterIdentifier</code> parameter. This value is stored as a lowercase string. </p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the identifier of an existing <code>DBClusterSnapshot</code>.</p> </li> <li> <p>If this identifier is for an automated snapshot, the <code>SnapshotType</code> parameter must also be specified.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterSnapshotIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Snapshot Type",
			"name": "SnapshotType",
			"description": "<p>The type of cluster snapshots to be returned. You can specify one of the following values:</p> <ul> <li> <p> <code>automated</code> - Return all cluster snapshots that Amazon DocumentDB has automatically created for your Amazon Web Services account.</p> </li> <li> <p> <code>manual</code> - Return all cluster snapshots that you have manually created for your Amazon Web Services account.</p> </li> <li> <p> <code>shared</code> - Return all manual cluster snapshots that have been shared to your Amazon Web Services account.</p> </li> <li> <p> <code>public</code> - Return all cluster snapshots that have been marked as public.</p> </li> </ul> <p>If you don't specify a <code>SnapshotType</code> value, then both automated and manual cluster snapshots are returned. You can include shared cluster snapshots with these results by setting the <code>IncludeShared</code> parameter to <code>true</code>. You can include public cluster snapshots with these results by setting the<code>IncludePublic</code> parameter to <code>true</code>.</p> <p>The <code>IncludeShared</code> and <code>IncludePublic</code> parameters don't apply for <code>SnapshotType</code> values of <code>manual</code> or <code>automated</code>. The <code>IncludePublic</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>shared</code>. The <code>IncludeShared</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>public</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SnapshotType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"description": "This parameter is not currently supported.",
			"default": "[\n  {\n    \"Name\": {},\n    \"Values\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Include Shared",
			"name": "IncludeShared",
			"description": "Set to <code>true</code> to include shared manual cluster snapshots from other Amazon Web Services accounts that this Amazon Web Services account has been given permission to copy or restore, and otherwise <code>false</code>. The default is <code>false</code>.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "IncludeShared",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Include Public",
			"name": "IncludePublic",
			"description": "Set to <code>true</code> to include manual cluster snapshots that are public and can be copied or restored by any Amazon Web Services account, and otherwise <code>false</code>. The default is <code>false</code>.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "IncludePublic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeDBClusterSnapshots",
			"type": "options",
			"options": [
				{
					"name": "Describe DB Cluster Snapshots",
					"value": "DescribeDBClusterSnapshots"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Cluster Snapshots"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeDBClusterSnapshots",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeDBClusterSnapshots",
			"type": "options",
			"options": [
				{
					"name": "Describe DB Cluster Snapshots",
					"value": "DescribeDBClusterSnapshots"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Snapshots"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeDBClusterSnapshots<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Cluster Snapshots"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeDBClusters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Clusters"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Identifier",
			"name": "DBClusterIdentifier",
			"description": "<p>The user-provided cluster identifier. If this parameter is specified, information from only the specific cluster is returned. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match an existing <code>DBClusterIdentifier</code>.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Clusters"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"description": "<p>A filter that specifies one or more clusters to describe.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts cluster identifiers and cluster Amazon Resource Names (ARNs). The results list only includes information about the clusters identified by these ARNs.</p> </li> </ul>",
			"default": "[\n  {\n    \"Name\": {},\n    \"Values\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Clusters"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Clusters"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Clusters"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeDBClusters",
			"type": "options",
			"options": [
				{
					"name": "Describe DB Clusters",
					"value": "DescribeDBClusters"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Clusters"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Clusters"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Clusters"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeDBClusters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Clusters"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Clusters"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Clusters"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeDBClusters",
			"type": "options",
			"options": [
				{
					"name": "Describe DB Clusters",
					"value": "DescribeDBClusters"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Clusters"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Clusters"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeDBClusters<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Clusters"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Clusters"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeDBEngineVersions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Engine Versions"
					]
				}
			}
		},
		{
			"displayName": "Engine",
			"name": "Engine",
			"description": "The database engine to return.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Engine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Engine Versions"
					]
				}
			}
		},
		{
			"displayName": "Engine Version",
			"name": "EngineVersion",
			"description": "<p>The database engine version to return.</p> <p>Example: <code>3.6.0</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EngineVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Engine Versions"
					]
				}
			}
		},
		{
			"displayName": "DB Parameter Group Family",
			"name": "DBParameterGroupFamily",
			"description": "<p>The name of a specific parameter group family to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match an existing <code>DBParameterGroupFamily</code>.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBParameterGroupFamily",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Engine Versions"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"description": "This parameter is not currently supported.",
			"default": "[\n  {\n    \"Name\": {},\n    \"Values\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Engine Versions"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Engine Versions"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Engine Versions"
					]
				}
			}
		},
		{
			"displayName": "Default Only",
			"name": "DefaultOnly",
			"description": "Indicates that only the default version of the specified engine or engine and major version combination is returned.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "DefaultOnly",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Engine Versions"
					]
				}
			}
		},
		{
			"displayName": "List Supported Character Sets",
			"name": "ListSupportedCharacterSets",
			"description": "If this parameter is specified and the requested engine supports the <code>CharacterSetName</code> parameter for <code>CreateDBInstance</code>, the response includes a list of supported character sets for each engine version. ",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ListSupportedCharacterSets",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Engine Versions"
					]
				}
			}
		},
		{
			"displayName": "List Supported Timezones",
			"name": "ListSupportedTimezones",
			"description": "If this parameter is specified and the requested engine supports the <code>TimeZone</code> parameter for <code>CreateDBInstance</code>, the response includes a list of supported time zones for each engine version. ",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ListSupportedTimezones",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Engine Versions"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeDBEngineVersions",
			"type": "options",
			"options": [
				{
					"name": "Describe DB Engine Versions",
					"value": "DescribeDBEngineVersions"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Engine Versions"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Engine Versions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Engine Versions"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeDBEngineVersions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Engine Versions"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Engine Versions"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Engine Versions"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeDBEngineVersions",
			"type": "options",
			"options": [
				{
					"name": "Describe DB Engine Versions",
					"value": "DescribeDBEngineVersions"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Engine Versions"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Engine Versions"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeDBEngineVersions<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Engine Versions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Engine Versions"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeDBInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Instances"
					]
				}
			}
		},
		{
			"displayName": "DB Instance Identifier",
			"name": "DBInstanceIdentifier",
			"description": "<p>The user-provided instance identifier. If this parameter is specified, information from only the specific instance is returned. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the identifier of an existing <code>DBInstance</code>.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBInstanceIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Instances"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"description": "<p>A filter that specifies one or more instances to describe.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts cluster identifiers and cluster Amazon Resource Names (ARNs). The results list includes only the information about the instances that are associated with the clusters that are identified by these ARNs.</p> </li> <li> <p> <code>db-instance-id</code> - Accepts instance identifiers and instance ARNs. The results list includes only the information about the instances that are identified by these ARNs.</p> </li> </ul>",
			"default": "[\n  {\n    \"Name\": {},\n    \"Values\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Instances"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Instances"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Instances"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeDBInstances",
			"type": "options",
			"options": [
				{
					"name": "Describe DB Instances",
					"value": "DescribeDBInstances"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Instances"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Instances"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeDBInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Instances"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Instances"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Instances"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeDBInstances",
			"type": "options",
			"options": [
				{
					"name": "Describe DB Instances",
					"value": "DescribeDBInstances"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Instances"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeDBInstances<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Instances"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Instances"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeDBSubnetGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Subnet Groups"
					]
				}
			}
		},
		{
			"displayName": "DB Subnet Group Name",
			"name": "DBSubnetGroupName",
			"description": "The name of the subnet group to return details for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBSubnetGroupName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Subnet Groups"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"description": "This parameter is not currently supported.",
			"default": "[\n  {\n    \"Name\": {},\n    \"Values\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Subnet Groups"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Subnet Groups"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Subnet Groups"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeDBSubnetGroups",
			"type": "options",
			"options": [
				{
					"name": "Describe DB Subnet Groups",
					"value": "DescribeDBSubnetGroups"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Subnet Groups"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Subnet Groups"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe DB Subnet Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeDBSubnetGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Subnet Groups"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Subnet Groups"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Subnet Groups"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeDBSubnetGroups",
			"type": "options",
			"options": [
				{
					"name": "Describe DB Subnet Groups",
					"value": "DescribeDBSubnetGroups"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Subnet Groups"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Subnet Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeDBSubnetGroups<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Subnet Groups"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe DB Subnet Groups"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeEngineDefaultClusterParameters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Engine Default Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "DB Parameter Group Family",
			"name": "DBParameterGroupFamily",
			"required": true,
			"description": "The name of the cluster parameter group family to return the engine parameter information for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBParameterGroupFamily",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Engine Default Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"description": "This parameter is not currently supported.",
			"default": "[\n  {\n    \"Name\": {},\n    \"Values\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Engine Default Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Engine Default Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Engine Default Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeEngineDefaultClusterParameters",
			"type": "options",
			"options": [
				{
					"name": "Describe Engine Default Cluster Parameters",
					"value": "DescribeEngineDefaultClusterParameters"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Engine Default Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Engine Default Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Engine Default Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeEngineDefaultClusterParameters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Engine Default Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeEngineDefaultClusterParameters",
			"type": "options",
			"options": [
				{
					"name": "Describe Engine Default Cluster Parameters",
					"value": "DescribeEngineDefaultClusterParameters"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Engine Default Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Engine Default Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeEngineDefaultClusterParameters<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Engine Default Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Engine Default Cluster Parameters"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeEventCategories",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Event Categories"
					]
				}
			}
		},
		{
			"displayName": "Source Type",
			"name": "SourceType",
			"description": "<p>The type of source that is generating the events.</p> <p>Valid values: <code>db-instance</code>, <code>db-parameter-group</code>, <code>db-security-group</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SourceType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Event Categories"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"description": "This parameter is not currently supported.",
			"default": "[\n  {\n    \"Name\": {},\n    \"Values\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Event Categories"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeEventCategories",
			"type": "options",
			"options": [
				{
					"name": "Describe Event Categories",
					"value": "DescribeEventCategories"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Event Categories"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Event Categories"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Event Categories"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeEventCategories",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Event Categories"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeEventCategories",
			"type": "options",
			"options": [
				{
					"name": "Describe Event Categories",
					"value": "DescribeEventCategories"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Event Categories"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Event Categories"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeEventCategories<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Event Categories"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Event Categories"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeEventSubscriptions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Event Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "Subscription Name",
			"name": "SubscriptionName",
			"description": "The name of the Amazon DocumentDB event notification subscription that you want to describe.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SubscriptionName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Event Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"description": "This parameter is not currently supported.",
			"default": "[\n  {\n    \"Name\": {},\n    \"Values\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Event Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Event Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Event Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeEventSubscriptions",
			"type": "options",
			"options": [
				{
					"name": "Describe Event Subscriptions",
					"value": "DescribeEventSubscriptions"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Event Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Event Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Event Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeEventSubscriptions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Event Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Event Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Event Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeEventSubscriptions",
			"type": "options",
			"options": [
				{
					"name": "Describe Event Subscriptions",
					"value": "DescribeEventSubscriptions"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Event Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Event Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeEventSubscriptions<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Event Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Event Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeEvents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Source Identifier",
			"name": "SourceIdentifier",
			"description": "<p>The identifier of the event source for which events are returned. If not specified, then all sources are included in the response.</p> <p>Constraints:</p> <ul> <li> <p>If <code>SourceIdentifier</code> is provided, <code>SourceType</code> must also be provided.</p> </li> <li> <p>If the source type is <code>DBInstance</code>, a <code>DBInstanceIdentifier</code> must be provided.</p> </li> <li> <p>If the source type is <code>DBSecurityGroup</code>, a <code>DBSecurityGroupName</code> must be provided.</p> </li> <li> <p>If the source type is <code>DBParameterGroup</code>, a <code>DBParameterGroupName</code> must be provided.</p> </li> <li> <p>If the source type is <code>DBSnapshot</code>, a <code>DBSnapshotIdentifier</code> must be provided.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SourceIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Source Type",
			"name": "SourceType",
			"description": "The event source to retrieve events for. If no value is specified, all events are returned.",
			"default": "db-instance",
			"type": "options",
			"options": [
				{
					"name": "DB Instance",
					"value": "db-instance"
				},
				{
					"name": "DB Parameter Group",
					"value": "db-parameter-group"
				},
				{
					"name": "DB Security Group",
					"value": "db-security-group"
				},
				{
					"name": "DB Snapshot",
					"value": "db-snapshot"
				},
				{
					"name": "DB Cluster",
					"value": "db-cluster"
				},
				{
					"name": "DB Cluster Snapshot",
					"value": "db-cluster-snapshot"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "SourceType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Start Time",
			"name": "StartTime",
			"description": "<p> The beginning of the time interval to retrieve events for, specified in ISO 8601 format. </p> <p>Example: 2009-07-08T18:00Z</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StartTime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "End Time",
			"name": "EndTime",
			"description": "<p> The end of the time interval for which to retrieve events, specified in ISO 8601 format. </p> <p>Example: 2009-07-08T18:00Z</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EndTime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Duration",
			"name": "Duration",
			"description": "<p>The number of minutes to retrieve events for.</p> <p>Default: 60</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Duration",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Event Categories",
			"name": "EventCategories",
			"description": "A list of event categories that trigger notifications for an event notification subscription.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "EventCategories",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"description": "This parameter is not currently supported.",
			"default": "[\n  {\n    \"Name\": {},\n    \"Values\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeEvents",
			"type": "options",
			"options": [
				{
					"name": "Describe Events",
					"value": "DescribeEvents"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeEvents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeEvents",
			"type": "options",
			"options": [
				{
					"name": "Describe Events",
					"value": "DescribeEvents"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Events"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeEvents<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Events"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeGlobalClusters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Global Clusters"
					]
				}
			}
		},
		{
			"displayName": "Global Cluster Identifier",
			"name": "GlobalClusterIdentifier",
			"description": "The user-supplied cluster identifier. If this parameter is specified, information from only the specific cluster is returned. This parameter isn't case-sensitive.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "GlobalClusterIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Global Clusters"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"description": "<p>A filter that specifies one or more global DB clusters to describe.</p> <p>Supported filters: <code>db-cluster-id</code> accepts cluster identifiers and cluster Amazon Resource Names (ARNs). The results list will only include information about the clusters identified by these ARNs.</p>",
			"default": "[\n  {\n    \"Name\": {},\n    \"Values\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Global Clusters"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results. ",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Global Clusters"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "An optional pagination token provided by a previous <code>DescribeGlobalClusters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Global Clusters"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeGlobalClusters",
			"type": "options",
			"options": [
				{
					"name": "Describe Global Clusters",
					"value": "DescribeGlobalClusters"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Global Clusters"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Global Clusters"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Global Clusters"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeGlobalClusters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Global Clusters"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Global Clusters"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Global Clusters"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeGlobalClusters",
			"type": "options",
			"options": [
				{
					"name": "Describe Global Clusters",
					"value": "DescribeGlobalClusters"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Global Clusters"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Global Clusters"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeGlobalClusters<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Global Clusters"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Global Clusters"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeOrderableDBInstanceOptions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Orderable DB Instance Options"
					]
				}
			}
		},
		{
			"displayName": "Engine",
			"name": "Engine",
			"required": true,
			"description": "The name of the engine to retrieve instance options for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Engine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Orderable DB Instance Options"
					]
				}
			}
		},
		{
			"displayName": "Engine Version",
			"name": "EngineVersion",
			"description": "The engine version filter value. Specify this parameter to show only the available offerings that match the specified engine version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EngineVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Orderable DB Instance Options"
					]
				}
			}
		},
		{
			"displayName": "DB Instance Class",
			"name": "DBInstanceClass",
			"description": "The instance class filter value. Specify this parameter to show only the available offerings that match the specified instance class.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBInstanceClass",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Orderable DB Instance Options"
					]
				}
			}
		},
		{
			"displayName": "License Model",
			"name": "LicenseModel",
			"description": "The license model filter value. Specify this parameter to show only the available offerings that match the specified license model.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "LicenseModel",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Orderable DB Instance Options"
					]
				}
			}
		},
		{
			"displayName": "Vpc",
			"name": "Vpc",
			"description": "The virtual private cloud (VPC) filter value. Specify this parameter to show only the available VPC or non-VPC offerings.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "Vpc",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Orderable DB Instance Options"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"description": "This parameter is not currently supported.",
			"default": "[\n  {\n    \"Name\": {},\n    \"Values\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Orderable DB Instance Options"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Orderable DB Instance Options"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Orderable DB Instance Options"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeOrderableDBInstanceOptions",
			"type": "options",
			"options": [
				{
					"name": "Describe Orderable DB Instance Options",
					"value": "DescribeOrderableDBInstanceOptions"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Orderable DB Instance Options"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Orderable DB Instance Options"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Orderable DB Instance Options"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeOrderableDBInstanceOptions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Orderable DB Instance Options"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Orderable DB Instance Options"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Orderable DB Instance Options"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeOrderableDBInstanceOptions",
			"type": "options",
			"options": [
				{
					"name": "Describe Orderable DB Instance Options",
					"value": "DescribeOrderableDBInstanceOptions"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Orderable DB Instance Options"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Orderable DB Instance Options"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeOrderableDBInstanceOptions<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Orderable DB Instance Options"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Orderable DB Instance Options"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribePendingMaintenanceActions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Pending Maintenance Actions"
					]
				}
			}
		},
		{
			"displayName": "Resource Identifier",
			"name": "ResourceIdentifier",
			"description": "The ARN of a resource to return pending maintenance actions for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ResourceIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Pending Maintenance Actions"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"description": "<p>A filter that specifies one or more resources to return pending maintenance actions for.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts cluster identifiers and cluster Amazon Resource Names (ARNs). The results list includes only pending maintenance actions for the clusters identified by these ARNs.</p> </li> <li> <p> <code>db-instance-id</code> - Accepts instance identifiers and instance ARNs. The results list includes only pending maintenance actions for the DB instances identified by these ARNs.</p> </li> </ul>",
			"default": "[\n  {\n    \"Name\": {},\n    \"Values\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Pending Maintenance Actions"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Pending Maintenance Actions"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Pending Maintenance Actions"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribePendingMaintenanceActions",
			"type": "options",
			"options": [
				{
					"name": "Describe Pending Maintenance Actions",
					"value": "DescribePendingMaintenanceActions"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Pending Maintenance Actions"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Pending Maintenance Actions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Pending Maintenance Actions"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribePendingMaintenanceActions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Pending Maintenance Actions"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Pending Maintenance Actions"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Pending Maintenance Actions"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribePendingMaintenanceActions",
			"type": "options",
			"options": [
				{
					"name": "Describe Pending Maintenance Actions",
					"value": "DescribePendingMaintenanceActions"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Pending Maintenance Actions"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Pending Maintenance Actions"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribePendingMaintenanceActions<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Pending Maintenance Actions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Pending Maintenance Actions"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=FailoverDBCluster",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Failover DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Identifier",
			"name": "DBClusterIdentifier",
			"description": "<p>A cluster identifier to force a failover for. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Failover DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Target DB Instance Identifier",
			"name": "TargetDBInstanceIdentifier",
			"description": "<p>The name of the instance to promote to the primary instance.</p> <p>You must specify the instance identifier for an Amazon DocumentDB replica in the cluster. For example, <code>mydbcluster-replica1</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TargetDBInstanceIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Failover DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "FailoverDBCluster",
			"type": "options",
			"options": [
				{
					"name": "Failover DB Cluster",
					"value": "FailoverDBCluster"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Failover DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Failover DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Failover DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=FailoverDBCluster",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Failover DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "FailoverDBCluster",
			"type": "options",
			"options": [
				{
					"name": "Failover DB Cluster",
					"value": "FailoverDBCluster"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Failover DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Failover DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=FailoverDBCluster<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Failover DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Failover DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ListTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Name",
			"name": "ResourceName",
			"required": true,
			"description": "The Amazon DocumentDB resource with tags to be listed. This value is an Amazon Resource Name (ARN).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ResourceName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"description": "This parameter is not currently supported.",
			"default": "[\n  {\n    \"Name\": {},\n    \"Values\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "List Tags For Resource",
					"value": "ListTagsForResource"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "List Tags For Resource",
					"value": "ListTagsForResource"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListTagsForResource<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ModifyDBCluster",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Identifier",
			"name": "DBClusterIdentifier",
			"required": true,
			"description": "<p>The cluster identifier for the cluster that is being modified. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "New DB Cluster Identifier",
			"name": "NewDBClusterIdentifier",
			"description": "<p>The new cluster identifier for the cluster when renaming a cluster. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster2</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NewDBClusterIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Apply Immediately",
			"name": "ApplyImmediately",
			"description": "<p>A value that specifies whether the changes in this request and any pending changes are asynchronously applied as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the cluster. If this parameter is set to <code>false</code>, changes to the cluster are applied during the next maintenance window.</p> <p>The <code>ApplyImmediately</code> parameter affects only the <code>NewDBClusterIdentifier</code> and <code>MasterUserPassword</code> values. If you set this parameter value to <code>false</code>, the changes to the <code>NewDBClusterIdentifier</code> and <code>MasterUserPassword</code> values are applied during the next maintenance window. All other changes are applied immediately, regardless of the value of the <code>ApplyImmediately</code> parameter.</p> <p>Default: <code>false</code> </p>",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ApplyImmediately",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Backup Retention Period",
			"name": "BackupRetentionPeriod",
			"description": "<p>The number of days for which automated backups are retained. You must specify a minimum value of 1.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 1 to 35.</p> </li> </ul>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "BackupRetentionPeriod",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Parameter Group Name",
			"name": "DBClusterParameterGroupName",
			"description": "The name of the cluster parameter group to use for the cluster.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterParameterGroupName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Vpc Security Group Ids",
			"name": "VpcSecurityGroupIds",
			"description": "A list of virtual private cloud (VPC) security groups that the cluster will belong to.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "VpcSecurityGroupIds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "Port",
			"description": "<p>The port number on which the cluster accepts connections.</p> <p>Constraints: Must be a value from <code>1150</code> to <code>65535</code>. </p> <p>Default: The same port as the original cluster.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Port",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Master User Password",
			"name": "MasterUserPassword",
			"description": "<p>The password for the master database user. This password can contain any printable ASCII character except forward slash (/), double quote (\"), or the \"at\" symbol (@).</p> <p>Constraints: Must contain from 8 to 100 characters.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MasterUserPassword",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Preferred Backup Window",
			"name": "PreferredBackupWindow",
			"description": "<p>The daily time range during which automated backups are created if automated backups are enabled, using the <code>BackupRetentionPeriod</code> parameter. </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region. </p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PreferredBackupWindow",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Preferred Maintenance Window",
			"name": "PreferredMaintenanceWindow",
			"description": "<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week. </p> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Minimum 30-minute window.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PreferredMaintenanceWindow",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Cloudwatch Logs Export Configuration",
			"name": "CloudwatchLogsExportConfiguration",
			"description": "The configuration setting for the log types to be enabled for export to Amazon CloudWatch Logs for a specific instance or cluster. The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs are exported (or not exported) to CloudWatch Logs.",
			"default": "{\n  \"EnableLogTypes\": [\n    null\n  ],\n  \"DisableLogTypes\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "CloudwatchLogsExportConfiguration",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Engine Version",
			"name": "EngineVersion",
			"description": "The version number of the database engine to which you want to upgrade. Modifying engine version is not supported on Amazon DocumentDB.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EngineVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Deletion Protection",
			"name": "DeletionProtection",
			"description": "Specifies whether this cluster can be deleted. If <code>DeletionProtection</code> is enabled, the cluster cannot be deleted unless it is modified and <code>DeletionProtection</code> is disabled. <code>DeletionProtection</code> protects clusters from being accidentally deleted.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "DeletionProtection",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ModifyDBCluster",
			"type": "options",
			"options": [
				{
					"name": "Modify DB Cluster",
					"value": "ModifyDBCluster"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ModifyDBCluster",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ModifyDBCluster",
			"type": "options",
			"options": [
				{
					"name": "Modify DB Cluster",
					"value": "ModifyDBCluster"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ModifyDBCluster<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ModifyDBClusterParameterGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Parameter Group Name",
			"name": "DBClusterParameterGroupName",
			"required": true,
			"description": "The name of the cluster parameter group to modify.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterParameterGroupName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Parameters",
			"name": "Parameters",
			"required": true,
			"description": "A list of parameters in the cluster parameter group to modify.",
			"default": "[\n  {\n    \"ParameterName\": {},\n    \"ParameterValue\": {},\n    \"Description\": {},\n    \"Source\": {},\n    \"ApplyType\": {},\n    \"DataType\": {},\n    \"AllowedValues\": {},\n    \"IsModifiable\": {},\n    \"MinimumEngineVersion\": {},\n    \"ApplyMethod\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Parameters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ModifyDBClusterParameterGroup",
			"type": "options",
			"options": [
				{
					"name": "Modify DB Cluster Parameter Group",
					"value": "ModifyDBClusterParameterGroup"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ModifyDBClusterParameterGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ModifyDBClusterParameterGroup",
			"type": "options",
			"options": [
				{
					"name": "Modify DB Cluster Parameter Group",
					"value": "ModifyDBClusterParameterGroup"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ModifyDBClusterParameterGroup<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ModifyDBClusterSnapshotAttribute",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster Snapshot Attribute"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Snapshot Identifier",
			"name": "DBClusterSnapshotIdentifier",
			"required": true,
			"description": "The identifier for the cluster snapshot to modify the attributes for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterSnapshotIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster Snapshot Attribute"
					]
				}
			}
		},
		{
			"displayName": "Attribute Name",
			"name": "AttributeName",
			"required": true,
			"description": "<p>The name of the cluster snapshot attribute to modify.</p> <p>To manage authorization for other Amazon Web Services accounts to copy or restore a manual cluster snapshot, set this value to <code>restore</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "AttributeName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster Snapshot Attribute"
					]
				}
			}
		},
		{
			"displayName": "Values To Add",
			"name": "ValuesToAdd",
			"description": "<p>A list of cluster snapshot attributes to add to the attribute specified by <code>AttributeName</code>.</p> <p>To authorize other Amazon Web Services accounts to copy or restore a manual cluster snapshot, set this list to include one or more Amazon Web Services account IDs. To make the manual cluster snapshot restorable by any Amazon Web Services account, set it to <code>all</code>. Do not add the <code>all</code> value for any manual cluster snapshots that contain private information that you don't want to be available to all Amazon Web Services accounts.</p>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ValuesToAdd",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster Snapshot Attribute"
					]
				}
			}
		},
		{
			"displayName": "Values To Remove",
			"name": "ValuesToRemove",
			"description": "<p>A list of cluster snapshot attributes to remove from the attribute specified by <code>AttributeName</code>.</p> <p>To remove authorization for other Amazon Web Services accounts to copy or restore a manual cluster snapshot, set this list to include one or more Amazon Web Services account identifiers. To remove authorization for any Amazon Web Services account to copy or restore the cluster snapshot, set it to <code>all</code> . If you specify <code>all</code>, an Amazon Web Services account whose account ID is explicitly added to the <code>restore</code> attribute can still copy or restore a manual cluster snapshot.</p>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ValuesToRemove",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster Snapshot Attribute"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ModifyDBClusterSnapshotAttribute",
			"type": "options",
			"options": [
				{
					"name": "Modify DB Cluster Snapshot Attribute",
					"value": "ModifyDBClusterSnapshotAttribute"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster Snapshot Attribute"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster Snapshot Attribute"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Cluster Snapshot Attribute"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ModifyDBClusterSnapshotAttribute",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Cluster Snapshot Attribute"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ModifyDBClusterSnapshotAttribute",
			"type": "options",
			"options": [
				{
					"name": "Modify DB Cluster Snapshot Attribute",
					"value": "ModifyDBClusterSnapshotAttribute"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Cluster Snapshot Attribute"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Cluster Snapshot Attribute"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ModifyDBClusterSnapshotAttribute<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Cluster Snapshot Attribute"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Cluster Snapshot Attribute"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ModifyDBInstance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Instance"
					]
				}
			}
		},
		{
			"displayName": "DB Instance Identifier",
			"name": "DBInstanceIdentifier",
			"required": true,
			"description": "<p>The instance identifier. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBInstance</code>.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBInstanceIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Instance"
					]
				}
			}
		},
		{
			"displayName": "DB Instance Class",
			"name": "DBInstanceClass",
			"description": "<p>The new compute and memory capacity of the instance; for example, <code>db.r5.large</code>. Not all instance classes are available in all Amazon Web Services Regions. </p> <p>If you modify the instance class, an outage occurs during the change. The change is applied during the next maintenance window, unless <code>ApplyImmediately</code> is specified as <code>true</code> for this request. </p> <p>Default: Uses existing setting.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBInstanceClass",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Apply Immediately",
			"name": "ApplyImmediately",
			"description": "<p>Specifies whether the modifications in this request and any pending modifications are asynchronously applied as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the instance. </p> <p> If this parameter is set to <code>false</code>, changes to the instance are applied during the next maintenance window. Some parameter changes can cause an outage and are applied on the next reboot.</p> <p>Default: <code>false</code> </p>",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ApplyImmediately",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Preferred Maintenance Window",
			"name": "PreferredMaintenanceWindow",
			"description": "<p>The weekly time range (in UTC) during which system maintenance can occur, which might result in an outage. Changing this parameter doesn't result in an outage except in the following situation, and the change is asynchronously applied as soon as possible. If there are pending actions that cause a reboot, and the maintenance window is changed to include the current time, changing this parameter causes a reboot of the instance. If you are moving this window to the current time, there must be at least 30 minutes between the current time and end of the window to ensure that pending changes are applied.</p> <p>Default: Uses existing setting.</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Must be at least 30 minutes.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PreferredMaintenanceWindow",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Auto Minor Version Upgrade",
			"name": "AutoMinorVersionUpgrade",
			"description": "This parameter does not apply to Amazon DocumentDB. Amazon DocumentDB does not perform minor version upgrades regardless of the value set.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "AutoMinorVersionUpgrade",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Instance"
					]
				}
			}
		},
		{
			"displayName": "New DB Instance Identifier",
			"name": "NewDBInstanceIdentifier",
			"description": "<p> The new instance identifier for the instance when renaming an instance. When you change the instance identifier, an instance reboot occurs immediately if you set <code>Apply Immediately</code> to <code>true</code>. It occurs during the next maintenance window if you set <code>Apply Immediately</code> to <code>false</code>. This value is stored as a lowercase string. </p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NewDBInstanceIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Instance"
					]
				}
			}
		},
		{
			"displayName": "CA Certificate Identifier",
			"name": "CACertificateIdentifier",
			"description": "Indicates the certificate that needs to be associated with the instance.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "CACertificateIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Copy Tags To Snapshot",
			"name": "CopyTagsToSnapshot",
			"description": "A value that indicates whether to copy all tags from the DB instance to snapshots of the DB instance. By default, tags are not copied.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "CopyTagsToSnapshot",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Promotion Tier",
			"name": "PromotionTier",
			"description": "<p>A value that specifies the order in which an Amazon DocumentDB replica is promoted to the primary instance after a failure of the existing primary instance.</p> <p>Default: 1</p> <p>Valid values: 0-15</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PromotionTier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Enable Performance Insights",
			"name": "EnablePerformanceInsights",
			"description": "A value that indicates whether to enable Performance Insights for the DB Instance. For more information, see <a href=\"https://docs.aws.amazon.com/documentdb/latest/developerguide/performance-insights.html\">Using Amazon Performance Insights</a>.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnablePerformanceInsights",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Performance Insights KMS Key ID",
			"name": "PerformanceInsightsKMSKeyId",
			"description": "<p>The KMS key identifier for encryption of Performance Insights data.</p> <p>The KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you do not specify a value for PerformanceInsightsKMSKeyId, then Amazon DocumentDB uses your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services region.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PerformanceInsightsKMSKeyId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ModifyDBInstance",
			"type": "options",
			"options": [
				{
					"name": "Modify DB Instance",
					"value": "ModifyDBInstance"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ModifyDBInstance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ModifyDBInstance",
			"type": "options",
			"options": [
				{
					"name": "Modify DB Instance",
					"value": "ModifyDBInstance"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ModifyDBInstance<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Instance"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ModifyDBSubnetGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "DB Subnet Group Name",
			"name": "DBSubnetGroupName",
			"required": true,
			"description": "<p>The name for the subnet group. This value is stored as a lowercase string. You can't modify the default subnet group. </p> <p>Constraints: Must match the name of an existing <code>DBSubnetGroup</code>. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBSubnetGroupName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "DB Subnet Group Description",
			"name": "DBSubnetGroupDescription",
			"description": "The description for the subnet group.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBSubnetGroupDescription",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Subnet Ids",
			"name": "SubnetIds",
			"required": true,
			"description": "The Amazon EC2 subnet IDs for the subnet group.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "SubnetIds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ModifyDBSubnetGroup",
			"type": "options",
			"options": [
				{
					"name": "Modify DB Subnet Group",
					"value": "ModifyDBSubnetGroup"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ModifyDBSubnetGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ModifyDBSubnetGroup",
			"type": "options",
			"options": [
				{
					"name": "Modify DB Subnet Group",
					"value": "ModifyDBSubnetGroup"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ModifyDBSubnetGroup<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify DB Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ModifyEventSubscription",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Subscription Name",
			"name": "SubscriptionName",
			"required": true,
			"description": "The name of the Amazon DocumentDB event notification subscription.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SubscriptionName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Sns Topic Arn",
			"name": "SnsTopicArn",
			"description": "The Amazon Resource Name (ARN) of the SNS topic created for event notification. The ARN is created by Amazon SNS when you create a topic and subscribe to it.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SnsTopicArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Source Type",
			"name": "SourceType",
			"description": "<p>The type of source that is generating the events. For example, if you want to be notified of events generated by an instance, set this parameter to <code>db-instance</code>. If this value is not specified, all events are returned.</p> <p>Valid values: <code>db-instance</code>, <code>db-parameter-group</code>, <code>db-security-group</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SourceType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Event Categories",
			"name": "EventCategories",
			"description": " A list of event categories for a <code>SourceType</code> that you want to subscribe to.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "EventCategories",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "Enabled",
			"description": " A Boolean value; set to <code>true</code> to activate the subscription. ",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "Enabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ModifyEventSubscription",
			"type": "options",
			"options": [
				{
					"name": "Modify Event Subscription",
					"value": "ModifyEventSubscription"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ModifyEventSubscription",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ModifyEventSubscription",
			"type": "options",
			"options": [
				{
					"name": "Modify Event Subscription",
					"value": "ModifyEventSubscription"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ModifyEventSubscription<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ModifyGlobalCluster",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Global Cluster Identifier",
			"name": "GlobalClusterIdentifier",
			"required": true,
			"description": "<p>The identifier for the global cluster being modified. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing global cluster.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "GlobalClusterIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "New Global Cluster Identifier",
			"name": "NewGlobalClusterIdentifier",
			"description": "<p>The new identifier for a global cluster when you modify a global cluster. This value is stored as a lowercase string.</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens</p> <p>The first character must be a letter</p> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-cluster2</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NewGlobalClusterIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Deletion Protection",
			"name": "DeletionProtection",
			"description": "Indicates if the global cluster has deletion protection enabled. The global cluster can't be deleted when deletion protection is enabled. ",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "DeletionProtection",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ModifyGlobalCluster",
			"type": "options",
			"options": [
				{
					"name": "Modify Global Cluster",
					"value": "ModifyGlobalCluster"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Modify Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ModifyGlobalCluster",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ModifyGlobalCluster",
			"type": "options",
			"options": [
				{
					"name": "Modify Global Cluster",
					"value": "ModifyGlobalCluster"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ModifyGlobalCluster<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Modify Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=RebootDBInstance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Reboot DB Instance"
					]
				}
			}
		},
		{
			"displayName": "DB Instance Identifier",
			"name": "DBInstanceIdentifier",
			"required": true,
			"description": "<p>The instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBInstance</code>.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBInstanceIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Reboot DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Force Failover",
			"name": "ForceFailover",
			"description": "<p> When <code>true</code>, the reboot is conducted through a Multi-AZ failover. </p> <p>Constraint: You can't specify <code>true</code> if the instance is not configured for Multi-AZ.</p>",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ForceFailover",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Reboot DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RebootDBInstance",
			"type": "options",
			"options": [
				{
					"name": "Reboot DB Instance",
					"value": "RebootDBInstance"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Reboot DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Reboot DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Reboot DB Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RebootDBInstance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Reboot DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RebootDBInstance",
			"type": "options",
			"options": [
				{
					"name": "Reboot DB Instance",
					"value": "RebootDBInstance"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Reboot DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Reboot DB Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RebootDBInstance<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Reboot DB Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Reboot DB Instance"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=RemoveFromGlobalCluster",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove From Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Global Cluster Identifier",
			"name": "GlobalClusterIdentifier",
			"required": true,
			"description": "The cluster identifier to detach from the Amazon DocumentDB global cluster. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "GlobalClusterIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove From Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Identifier",
			"name": "DbClusterIdentifier",
			"required": true,
			"description": "The Amazon Resource Name (ARN) identifying the cluster that was detached from the Amazon DocumentDB global cluster. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DbClusterIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove From Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RemoveFromGlobalCluster",
			"type": "options",
			"options": [
				{
					"name": "Remove From Global Cluster",
					"value": "RemoveFromGlobalCluster"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove From Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove From Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove From Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RemoveFromGlobalCluster",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove From Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RemoveFromGlobalCluster",
			"type": "options",
			"options": [
				{
					"name": "Remove From Global Cluster",
					"value": "RemoveFromGlobalCluster"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove From Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove From Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RemoveFromGlobalCluster<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove From Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove From Global Cluster"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=RemoveSourceIdentifierFromSubscription",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove Source Identifier From Subscription"
					]
				}
			}
		},
		{
			"displayName": "Subscription Name",
			"name": "SubscriptionName",
			"required": true,
			"description": "The name of the Amazon DocumentDB event notification subscription that you want to remove a source identifier from.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SubscriptionName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove Source Identifier From Subscription"
					]
				}
			}
		},
		{
			"displayName": "Source Identifier",
			"name": "SourceIdentifier",
			"required": true,
			"description": " The source identifier to be removed from the subscription, such as the instance identifier for an instance, or the name of a security group. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SourceIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove Source Identifier From Subscription"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RemoveSourceIdentifierFromSubscription",
			"type": "options",
			"options": [
				{
					"name": "Remove Source Identifier From Subscription",
					"value": "RemoveSourceIdentifierFromSubscription"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove Source Identifier From Subscription"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove Source Identifier From Subscription"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove Source Identifier From Subscription"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RemoveSourceIdentifierFromSubscription",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove Source Identifier From Subscription"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RemoveSourceIdentifierFromSubscription",
			"type": "options",
			"options": [
				{
					"name": "Remove Source Identifier From Subscription",
					"value": "RemoveSourceIdentifierFromSubscription"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove Source Identifier From Subscription"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove Source Identifier From Subscription"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RemoveSourceIdentifierFromSubscription<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove Source Identifier From Subscription"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove Source Identifier From Subscription"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=RemoveTagsFromResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove Tags From Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Name",
			"name": "ResourceName",
			"required": true,
			"description": "The Amazon DocumentDB resource that the tags are removed from. This value is an Amazon Resource Name (ARN).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ResourceName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove Tags From Resource"
					]
				}
			}
		},
		{
			"displayName": "Tag Keys",
			"name": "TagKeys",
			"required": true,
			"description": "The tag key (name) of the tag to be removed.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "TagKeys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove Tags From Resource"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RemoveTagsFromResource",
			"type": "options",
			"options": [
				{
					"name": "Remove Tags From Resource",
					"value": "RemoveTagsFromResource"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove Tags From Resource"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove Tags From Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Remove Tags From Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RemoveTagsFromResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove Tags From Resource"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RemoveTagsFromResource",
			"type": "options",
			"options": [
				{
					"name": "Remove Tags From Resource",
					"value": "RemoveTagsFromResource"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove Tags From Resource"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove Tags From Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RemoveTagsFromResource<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove Tags From Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Remove Tags From Resource"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ResetDBClusterParameterGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Reset DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Parameter Group Name",
			"name": "DBClusterParameterGroupName",
			"required": true,
			"description": "The name of the cluster parameter group to reset.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterParameterGroupName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Reset DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Reset All Parameters",
			"name": "ResetAllParameters",
			"description": "A value that is set to <code>true</code> to reset all parameters in the cluster parameter group to their default values, and <code>false</code> otherwise. You can't use this parameter if there is a list of parameter names specified for the <code>Parameters</code> parameter.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ResetAllParameters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Reset DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Parameters",
			"name": "Parameters",
			"description": "A list of parameter names in the cluster parameter group to reset to the default values. You can't use this parameter if the <code>ResetAllParameters</code> parameter is set to <code>true</code>.",
			"default": "[\n  {\n    \"ParameterName\": {},\n    \"ParameterValue\": {},\n    \"Description\": {},\n    \"Source\": {},\n    \"ApplyType\": {},\n    \"DataType\": {},\n    \"AllowedValues\": {},\n    \"IsModifiable\": {},\n    \"MinimumEngineVersion\": {},\n    \"ApplyMethod\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Parameters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Reset DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ResetDBClusterParameterGroup",
			"type": "options",
			"options": [
				{
					"name": "Reset DB Cluster Parameter Group",
					"value": "ResetDBClusterParameterGroup"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Reset DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Reset DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Reset DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ResetDBClusterParameterGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Reset DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ResetDBClusterParameterGroup",
			"type": "options",
			"options": [
				{
					"name": "Reset DB Cluster Parameter Group",
					"value": "ResetDBClusterParameterGroup"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Reset DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Reset DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ResetDBClusterParameterGroup<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Reset DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Reset DB Cluster Parameter Group"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=RestoreDBClusterFromSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Availability Zones",
			"name": "AvailabilityZones",
			"description": "Provides the list of Amazon EC2 Availability Zones that instances in the restored DB cluster can be created in.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "AvailabilityZones",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Identifier",
			"name": "DBClusterIdentifier",
			"required": true,
			"description": "<p>The name of the cluster to create from the snapshot or cluster snapshot. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-snapshot-id</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Snapshot Identifier",
			"name": "SnapshotIdentifier",
			"required": true,
			"description": "<p>The identifier for the snapshot or cluster snapshot to restore from.</p> <p>You can use either the name or the Amazon Resource Name (ARN) to specify a cluster snapshot. However, you can use only the ARN to specify a snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing snapshot.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SnapshotIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Engine",
			"name": "Engine",
			"required": true,
			"description": "<p>The database engine to use for the new cluster.</p> <p>Default: The same as source.</p> <p>Constraint: Must be compatible with the engine of the source.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Engine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Engine Version",
			"name": "EngineVersion",
			"description": "The version of the database engine to use for the new cluster.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EngineVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "Port",
			"description": "<p>The port number on which the new cluster accepts connections.</p> <p>Constraints: Must be a value from <code>1150</code> to <code>65535</code>.</p> <p>Default: The same port as the original cluster.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Port",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "DB Subnet Group Name",
			"name": "DBSubnetGroupName",
			"description": "<p>The name of the subnet group to use for the new cluster.</p> <p>Constraints: If provided, must match the name of an existing <code>DBSubnetGroup</code>.</p> <p>Example: <code>mySubnetgroup</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBSubnetGroupName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Vpc Security Group Ids",
			"name": "VpcSecurityGroupIds",
			"description": "A list of virtual private cloud (VPC) security groups that the new cluster will belong to.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "VpcSecurityGroupIds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "The tags to be assigned to the restored cluster.",
			"default": "[\n  {\n    \"Key\": {},\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Kms Key ID",
			"name": "KmsKeyId",
			"description": "<p>The KMS key identifier to use when restoring an encrypted cluster from a DB snapshot or cluster snapshot.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are restoring a cluster with the same Amazon Web Services account that owns the KMS encryption key used to encrypt the new cluster, then you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>If you do not specify a value for the <code>KmsKeyId</code> parameter, then the following occurs:</p> <ul> <li> <p>If the snapshot or cluster snapshot in <code>SnapshotIdentifier</code> is encrypted, then the restored cluster is encrypted using the KMS key that was used to encrypt the snapshot or the cluster snapshot.</p> </li> <li> <p>If the snapshot or the cluster snapshot in <code>SnapshotIdentifier</code> is not encrypted, then the restored DB cluster is not encrypted.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "KmsKeyId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Enable Cloudwatch Logs Exports",
			"name": "EnableCloudwatchLogsExports",
			"description": "A list of log types that must be enabled for exporting to Amazon CloudWatch Logs.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnableCloudwatchLogsExports",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Deletion Protection",
			"name": "DeletionProtection",
			"description": "Specifies whether this cluster can be deleted. If <code>DeletionProtection</code> is enabled, the cluster cannot be deleted unless it is modified and <code>DeletionProtection</code> is disabled. <code>DeletionProtection</code> protects clusters from being accidentally deleted.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "DeletionProtection",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Parameter Group Name",
			"name": "DBClusterParameterGroupName",
			"description": "<p>The name of the DB cluster parameter group to associate with this DB cluster.</p> <p> <i>Type:</i> String.       <i>Required:</i> No.</p> <p>If this argument is omitted, the default DB cluster parameter group is used. If supplied, must match the name of an existing default DB cluster parameter group. The string must consist of from 1 to 255 letters, numbers or hyphens. Its first character must be a letter, and it cannot end with a hyphen or contain two consecutive hyphens.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterParameterGroupName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RestoreDBClusterFromSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Restore DB Cluster From Snapshot",
					"value": "RestoreDBClusterFromSnapshot"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RestoreDBClusterFromSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Restore DB Cluster From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RestoreDBClusterFromSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Restore DB Cluster From Snapshot",
					"value": "RestoreDBClusterFromSnapshot"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Restore DB Cluster From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Restore DB Cluster From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RestoreDBClusterFromSnapshot<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Restore DB Cluster From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Restore DB Cluster From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=RestoreDBClusterToPointInTime",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster To Point In Time"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Identifier",
			"name": "DBClusterIdentifier",
			"required": true,
			"description": "<p>The name of the new cluster to be created.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster To Point In Time"
					]
				}
			}
		},
		{
			"displayName": "Restore Type",
			"name": "RestoreType",
			"description": "<p>The type of restore to be performed. You can specify one of the following values:</p> <ul> <li> <p> <code>full-copy</code> - The new DB cluster is restored as a full copy of the source DB cluster.</p> </li> <li> <p> <code>copy-on-write</code> - The new DB cluster is restored as a clone of the source DB cluster.</p> </li> </ul> <p>Constraints: You can't specify <code>copy-on-write</code> if the engine version of the source DB cluster is earlier than 1.11.</p> <p>If you don't specify a <code>RestoreType</code> value, then the new DB cluster is restored as a full copy of the source DB cluster.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "RestoreType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster To Point In Time"
					]
				}
			}
		},
		{
			"displayName": "Source DB Cluster Identifier",
			"name": "SourceDBClusterIdentifier",
			"required": true,
			"description": "<p>The identifier of the source cluster from which to restore.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SourceDBClusterIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster To Point In Time"
					]
				}
			}
		},
		{
			"displayName": "Restore To Time",
			"name": "RestoreToTime",
			"description": "<p>The date and time to restore the cluster to.</p> <p>Valid values: A time in Universal Coordinated Time (UTC) format.</p> <p>Constraints:</p> <ul> <li> <p>Must be before the latest restorable time for the instance.</p> </li> <li> <p>Must be specified if the <code>UseLatestRestorableTime</code> parameter is not provided.</p> </li> <li> <p>Cannot be specified if the <code>UseLatestRestorableTime</code> parameter is <code>true</code>.</p> </li> <li> <p>Cannot be specified if the <code>RestoreType</code> parameter is <code>copy-on-write</code>.</p> </li> </ul> <p>Example: <code>2015-03-07T23:45:00Z</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "RestoreToTime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster To Point In Time"
					]
				}
			}
		},
		{
			"displayName": "Use Latest Restorable Time",
			"name": "UseLatestRestorableTime",
			"description": "<p>A value that is set to <code>true</code> to restore the cluster to the latest restorable backup time, and <code>false</code> otherwise. </p> <p>Default: <code>false</code> </p> <p>Constraints: Cannot be specified if the <code>RestoreToTime</code> parameter is provided.</p>",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "UseLatestRestorableTime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster To Point In Time"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "Port",
			"description": "<p>The port number on which the new cluster accepts connections.</p> <p>Constraints: Must be a value from <code>1150</code> to <code>65535</code>. </p> <p>Default: The default port for the engine.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Port",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster To Point In Time"
					]
				}
			}
		},
		{
			"displayName": "DB Subnet Group Name",
			"name": "DBSubnetGroupName",
			"description": "<p>The subnet group name to use for the new cluster.</p> <p>Constraints: If provided, must match the name of an existing <code>DBSubnetGroup</code>.</p> <p>Example: <code>mySubnetgroup</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBSubnetGroupName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster To Point In Time"
					]
				}
			}
		},
		{
			"displayName": "Vpc Security Group Ids",
			"name": "VpcSecurityGroupIds",
			"description": "A list of VPC security groups that the new cluster belongs to.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "VpcSecurityGroupIds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster To Point In Time"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "The tags to be assigned to the restored cluster.",
			"default": "[\n  {\n    \"Key\": {},\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster To Point In Time"
					]
				}
			}
		},
		{
			"displayName": "Kms Key ID",
			"name": "KmsKeyId",
			"description": "<p>The KMS key identifier to use when restoring an encrypted cluster from an encrypted cluster.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are restoring a cluster with the same Amazon Web Services account that owns the KMS encryption key used to encrypt the new cluster, then you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>You can restore to a new cluster and encrypt the new cluster with an KMS key that is different from the KMS key used to encrypt the source cluster. The new DB cluster is encrypted with the KMS key identified by the <code>KmsKeyId</code> parameter.</p> <p>If you do not specify a value for the <code>KmsKeyId</code> parameter, then the following occurs:</p> <ul> <li> <p>If the cluster is encrypted, then the restored cluster is encrypted using the KMS key that was used to encrypt the source cluster.</p> </li> <li> <p>If the cluster is not encrypted, then the restored cluster is not encrypted.</p> </li> </ul> <p>If <code>DBClusterIdentifier</code> refers to a cluster that is not encrypted, then the restore request is rejected.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "KmsKeyId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster To Point In Time"
					]
				}
			}
		},
		{
			"displayName": "Enable Cloudwatch Logs Exports",
			"name": "EnableCloudwatchLogsExports",
			"description": "A list of log types that must be enabled for exporting to Amazon CloudWatch Logs.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnableCloudwatchLogsExports",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster To Point In Time"
					]
				}
			}
		},
		{
			"displayName": "Deletion Protection",
			"name": "DeletionProtection",
			"description": "Specifies whether this cluster can be deleted. If <code>DeletionProtection</code> is enabled, the cluster cannot be deleted unless it is modified and <code>DeletionProtection</code> is disabled. <code>DeletionProtection</code> protects clusters from being accidentally deleted.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "DeletionProtection",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster To Point In Time"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RestoreDBClusterToPointInTime",
			"type": "options",
			"options": [
				{
					"name": "Restore DB Cluster To Point In Time",
					"value": "RestoreDBClusterToPointInTime"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster To Point In Time"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster To Point In Time"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restore DB Cluster To Point In Time"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RestoreDBClusterToPointInTime",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Restore DB Cluster To Point In Time"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RestoreDBClusterToPointInTime",
			"type": "options",
			"options": [
				{
					"name": "Restore DB Cluster To Point In Time",
					"value": "RestoreDBClusterToPointInTime"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Restore DB Cluster To Point In Time"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Restore DB Cluster To Point In Time"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RestoreDBClusterToPointInTime<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Restore DB Cluster To Point In Time"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Restore DB Cluster To Point In Time"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=StartDBCluster",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Start DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Identifier",
			"name": "DBClusterIdentifier",
			"required": true,
			"description": "The identifier of the cluster to restart. Example: <code>docdb-2019-05-28-15-24-52</code> ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Start DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "StartDBCluster",
			"type": "options",
			"options": [
				{
					"name": "Start DB Cluster",
					"value": "StartDBCluster"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Start DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Start DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Start DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=StartDBCluster",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Start DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "StartDBCluster",
			"type": "options",
			"options": [
				{
					"name": "Start DB Cluster",
					"value": "StartDBCluster"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Start DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Start DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=StartDBCluster<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Start DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Start DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=StopDBCluster",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Stop DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "DB Cluster Identifier",
			"name": "DBClusterIdentifier",
			"required": true,
			"description": "The identifier of the cluster to stop. Example: <code>docdb-2019-05-28-15-24-52</code> ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DBClusterIdentifier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Stop DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "StopDBCluster",
			"type": "options",
			"options": [
				{
					"name": "Stop DB Cluster",
					"value": "StopDBCluster"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Stop DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Stop DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Stop DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=StopDBCluster",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Stop DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "StopDBCluster",
			"type": "options",
			"options": [
				{
					"name": "Stop DB Cluster",
					"value": "StopDBCluster"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Stop DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2014-10-31",
			"type": "options",
			"options": [
				{
					"name": "2014 10 31",
					"value": "2014-10-31"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Stop DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=StopDBCluster<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Stop DB Cluster"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Stop DB Cluster"
					]
				}
			}
		},
];
