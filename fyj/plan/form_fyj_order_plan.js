Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};
	
	var Dataaudit = Jxstar.findComboData('audit');
	var items = [{
		border:false,
		layout:'form',
		autoHeight:true,
		cls:'x-form-main',
		items:[{
			anchor:'100%',
			border:false,
			layout:'column',
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'combo', fieldLabel:'状态', name:'fyj_order_plan__fyj_auditing',
						anchor:'100%', readOnly:true, editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Dataaudit
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Dataaudit[0][0]},
					{xtype:'datefield', fieldLabel:'编辑日期', name:'fyj_order_plan__fyj_edit_date', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'提交日期', name:'fyj_order_plan__fyj_audit_date', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'主键', name:'fyj_order_plan__fyj_plan_id', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'计划单号', name:'fyj_order_plan__fyj_plan_code', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'编辑部门', name:'fyj_order_plan__fyj_edit_dept', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'hidden', fieldLabel:'编辑人id', name:'fyj_order_plan__fyj_edit_userid', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'编辑人', name:'fyj_order_plan__fyj_edit_user', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'hidden', fieldLabel:'备注', name:'fyj_order_plan__fyj_memo', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'编辑部门id', name:'fyj_order_plan__fyj_edit_deptid', anchor:'100%'}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'fyj_order_plan'
	};

	config.param.formWidth = '100%';
	JxFormSub.formAddTab(config);

	config.eventcfg = {

	reloadMaterialPlan: function() { 
        
        var self = this;
		var myform = this.form;
		var fyj_plan_id = myform.get("fyj_order_plan__fyj_plan_id");
        var params = 'funid=fyj_order_plan&fyj_plan_id='+ fyj_plan_id +'&pagetype=form&eventcode=reloadMaterialPlan';

        var endcall = function(data) {
			//重新加载数据
			var fyj_plan_id = data.fyj_plan_id;
            if(fyj_plan_id&&fyj_plan_id.length>0){
                var nodeId='fyj_material_plan';
                var pageParam = {
                    pageType: 'grid', 
                    whereSql: 'fyj_material_plan.fyj_plan_id = ?',
                    whereValue: fyj_plan_id,
                    whereType: 'string',
                    showType: 'form'
                };
                Jxstar.createNode(nodeId, pageParam);
            }
		};
	    //发送请求
		Request.postRequest(params, endcall);
        
    }

};
	
	return new Jxstar.FormNode(config);
}