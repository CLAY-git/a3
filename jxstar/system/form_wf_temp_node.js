Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};
	
	var Datanodebf = Jxstar.findComboData('nodebf');
	var items = [{
		border:false,
		layout:'form',
		autoHeight:true,
		cls:'x-form-main',
		items:[{
			anchor:'100%',
			border:false,
			layout:'column',
			baseCls:'xf-panel',
			iconCls:'x-tool-toggle', 
			title:'基本信息',
			collapsible:false,
			collapsed:false,
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.495,
				layout:'form',
				items:[
					{xtype:'hidden', fieldLabel:'节点名称', name:'wf_temp_node__node_title', defaultval:'审批', anchor:'100%'},
					{xtype:'radiogroup', fieldLabel:'并发节点?', name:'wf_temp_node__agree_num', defaultval:'0', 
						anchor:'100%', editable:false,
						items:JxUtil.getGroupData('nodebf')},
					{xtype:'hidden', fieldLabel:'状态', name:'wf_temp_node__node_state', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'任务实例ID', name:'wf_temp_node__task_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'数据ID', name:'wf_temp_node__data_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'序号', name:'wf_temp_node__tmp_index', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'后节点', name:'wf_temp_node__next_node', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'过程ID', name:'wf_temp_node__process_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'功能ID', name:'wf_temp_node__fun_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'主键', name:'wf_temp_node__tmp_nodeid', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.495,
				layout:'form',
				items:[
					{xtype:'hidden', fieldLabel:'前节点', name:'wf_temp_node__pre_node', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'节点类型', name:'wf_temp_node__node_type', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'过程实例ID', name:'wf_temp_node__instance_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'备注', name:'wf_temp_node__tmp_desc', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'节点ID', name:'wf_temp_node__node_id', anchor:'100%'}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'wf_temp_node'
	};

	config.param.formWidth = '100%';
	JxFormSub.formAddSub(config);

	var Datanodepos = Jxstar.findComboData('nodepos');
	var myitem = config.param.items[0].items[0].items[0].items;
	var xitem = {xtype:'radiogroup', fieldLabel:'添加节点位置*', labelStyle:'color:red;', name:'nodepos', defaultval:'0', 
						anchor:'100%', editable:false, items:JxUtil.getGroupData('nodepos')};
	myitem.insert(0, xitem);
    
    config.initpage = function(fnode) {

        fnode.event.on('aftercreate', function(fe, data){
            //var pgrid = JxUtil.tmpNodeGrid;
            //if (pgrid) pgrid.getStore().reload();
        });
    };
	
	return new Jxstar.FormNode(config);
}