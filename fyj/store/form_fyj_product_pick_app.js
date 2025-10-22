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
					{xtype:'combo', fieldLabel:'状态', name:'fyj_product_pick_app__fyj_auditing',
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
					{xtype:'textfield', fieldLabel:'仓库', name:'fyj_product_pick_app__fyj_house_name', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'拣货单号', name:'fyj_product_pick_app__fyj_pick_code', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'来源单号', name:'fyj_product_pick_app__fyj_src_code', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'hidden', fieldLabel:'编辑部门id', name:'fyj_product_pick_app__fyj_edit_deptid', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'主键', name:'fyj_product_pick_app__fyj_app_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'编辑人id', name:'fyj_product_pick_app__fyj_edit_userid', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'单号', name:'fyj_product_pick_app__fyj_app_code', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'出库区域', name:'fyj_product_pick_app__fyj_area_name', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'申请单号', name:'fyj_product_pick_app__fyj_apply_code', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'申请人', name:'fyj_product_pick_app__fyj_sales_user', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'hidden', fieldLabel:'申请人id', name:'fyj_product_pick_app__fyj_sales_userid', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'来源id', name:'fyj_product_pick_app__fyj_src_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'申请id', name:'fyj_product_pick_app__fyj_apply_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'区域编码', name:'fyj_product_pick_app__fyj_area_code', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'编辑人', name:'fyj_product_pick_app__fyj_edit_user', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'datefield', fieldLabel:'编辑日期', name:'fyj_product_pick_app__fyj_edit_date', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'textfield', fieldLabel:'编辑部门', name:'fyj_product_pick_app__fyj_edit_dept', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'hidden', fieldLabel:'来源类型', name:'fyj_product_pick_app__fyj_src_type', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'仓库id', name:'fyj_product_pick_app__fyj_house_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'拣货id', name:'fyj_product_pick_app__fyj_pick_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'区域id', name:'fyj_product_pick_app__fyj_area_id', anchor:'100%'}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'fyj_product_pick_app'
	};

	config.param.formWidth = '100%';
	JxFormSub.formAddSub(config);

	config.eventcfg={
    showPick: function(){
        var self = this;
		var myform = this.form;
		var fyj_pick_id = myform.get("fyj_product_pick_app__fyj_pick_id");
        var nodeId='fyj_product_pick';
        var pageParam = {
            whereSql: 'fyj_pick_id = ?',
            whereValue: fyj_pick_id,
            whereType: "string"
        };
        Jxstar.createNode(nodeId, pageParam);
    },
    showPickApply: function(){
        var self = this;
		var myform = this.form;
		var fyj_apply_id = myform.get("fyj_product_pick_app__fyj_apply_id");
        var nodeId='fyj_product_pick_apply';
        var pageParam = {
            whereSql: 'fyj_apply_id = ?',
            whereValue: fyj_apply_id,
            whereType: "string"
        };
        Jxstar.createNode(nodeId, pageParam);
    },
    showOutPick: function(){
        var self = this;
		var myform = this.form;
		var fyj_src_id = myform.get("fyj_product_pick_app__fyj_src_id");
		var fyj_src_type = myform.get("fyj_product_pick_app__fyj_src_type");
        var nodeId = '';
		var where_sql = "";
		if(fyj_src_type == '2'){
			nodeId = 'fyj_product_out';
			where_sql = 'fyj_out_id = ?';
		}else if(fyj_src_type == '3'){
			nodeId = 'fyj_other_out';
			where_sql = 'fyj_out_id = ?';
		}else if(fyj_src_type == '4'){
			nodeId = 'fyj_work_pick';
			where_sql = 'fyj_pick_id = ?';
		}else if(fyj_src_type == '5'){
			nodeId = 'fyj_pur_back';
			where_sql = 'fyj_back_id = ?';
		}else{
            JxHint.alert(jx.project.tip131);//此单据无来源单据
            return false;
        }
        var pageParam = { 
            whereSql: where_sql,
            whereValue: fyj_src_id,
            whereType: "string"
        };
        Jxstar.createNode(nodeId, pageParam);
    }
}
	
	return new Jxstar.FormNode(config);
}