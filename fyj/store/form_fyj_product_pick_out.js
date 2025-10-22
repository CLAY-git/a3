Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};
	
	var Dataaudit = Jxstar.findComboData('audit');
	var Datafyj_pick_out_state = Jxstar.findComboData('fyj_pick_out_state');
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
					{xtype:'combo', fieldLabel:'状态', name:'fyj_product_pick_out__fyj_auditing',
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
					{xtype:'textfield', fieldLabel:'出库仓库', name:'fyj_product_pick_out__fyj_house_name', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'拣货单号', name:'fyj_product_pick_out__fyj_pick_code', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'来源单号', name:'fyj_product_pick_out__fyj_src_code', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'交易方', name:'fyj_product_pick_out__fyj_trader_name', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'hidden', fieldLabel:'申请id', name:'fyj_product_pick_out__fyj_apply_id', anchor:'100%'},
					{xtype:'datefield', fieldLabel:'提交时间', name:'fyj_product_pick_out__fyj_before_audit_date', format:'Y-m-d H:i:s', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'主键', name:'fyj_product_pick_out__fyj_out_id', anchor:'100%'},
					{xtype:'datefield', fieldLabel:'生效时间', name:'fyj_product_pick_out__fyj_audit_date', format:'Y-m-d H:i:s', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'区域id', name:'fyj_product_pick_out__fyj_area_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'编辑人id', name:'fyj_product_pick_out__fyj_edit_userid', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'出库单号', name:'fyj_product_pick_out__fyj_out_code', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'出库区域', name:'fyj_product_pick_out__fyj_area_name', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'申请单号', name:'fyj_product_pick_out__fyj_apply_code', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'申请人', name:'fyj_product_pick_out__fyj_sales_user', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'textfield', fieldLabel:'出库业务员', name:'fyj_product_pick_out__fyj_out_sales_user', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'textfield', fieldLabel:'修改人', name:'fyj_product_pick_out__fyj_modify_user', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'hidden', fieldLabel:'仓库id', name:'fyj_product_pick_out__fyj_house_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'来源id', name:'fyj_product_pick_out__fyj_src_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'来源类型', name:'fyj_product_pick_out__fyj_src_type', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'交易方编码', name:'fyj_product_pick_out__fyj_trader_code', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'编辑人', name:'fyj_product_pick_out__fyj_edit_user', defaultval:'fun_getUserName()', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'datefield', fieldLabel:'编辑日期', name:'fyj_product_pick_out__fyj_edit_date', defaultval:'fun_getToday()', format:'Y-m-d', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%'},
					{xtype:'textfield', fieldLabel:'编辑部门', name:'fyj_product_pick_out__fyj_edit_dept', defaultval:'fun_getDeptName()', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'combo', fieldLabel:'出库状态', name:'fyj_product_pick_out__fyj_out_state',
						anchor:'100%', readOnly:true, editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Datafyj_pick_out_state
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Datafyj_pick_out_state[0][0]},
					{xtype:'textfield', fieldLabel:'地址', name:'fyj_product_pick_out__fyj_trader_address', readOnly:true, anchor:'100%', maxLength:200},
					{xtype:'datefield', fieldLabel:'修改时间', name:'fyj_product_pick_out__fyj_modify_date', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'申请人id', name:'fyj_product_pick_out__fyj_sales_userid', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'编辑部门id', name:'fyj_product_pick_out__fyj_edit_deptid', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'区域编码', name:'fyj_product_pick_out__fyj_area_code', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'拣货单id', name:'fyj_product_pick_out__fyj_pick_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'交易方id', name:'fyj_product_pick_out__fyj_trader_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'出库业务员id', name:'fyj_product_pick_out__fyj_out_sales_userid', anchor:'100%'}
				]
			}
			]
		},{
			anchor:'100%',
			border:false,
			layout:'column',
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.99,
				layout:'form',
				items:[
					{xtype:'textarea', fieldLabel:'备注', name:'fyj_product_pick_out__fyj_memo', anchor:'100%', height:60, maxLength:200}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'fyj_product_pick_out'
	};

	config.param.formWidth = '100%';
	JxFormSub.formAddSub(config);

	config.initpage = function (formNode) {

    var myForm = formNode.page.getForm();
    var event = formNode.event;

    event.on('aftercreate', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        self.refreshForm();
        var grid = myform.myGrid;
        grid.getStore().reload();
    });

    event.on('aftersave', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        self.refreshForm();
        var grid = myform.myGrid;
        grid.getStore().reload();
    });

    event.on('afteraudit', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        var grid = myform.myGrid;
        grid.getStore().reload();
        self.refreshForm();
    });
};

config.eventcfg={
    revokeOrder:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_product_pick_out__fyj_out_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_product_pick_out__fyj_auditing');
        if(auditing!='3'){
            JxHint.alert("该单据未审核，不能执行");
            return ;
        }
        var hdcall = function(){
            var endcall = function(data) {
                record.set("fyj_product_pick_out__fyj_auditing", "0");
                record.commit();
                self.form.loadRecord(record);
                self.initForm();
            };
            //发送请求
            var params = 'funid=fyj_product_pick_out&eventcode=revokeOrder&keyid='+keyid;
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint,'确定撤回当前记录吗', function(btn) {
            if (btn == 'yes') hdcall();
        });   
	},
    setInvalid:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_product_pick_out__fyj_out_id');
        var fyj_auditing = form.get('fyj_product_pick_out__fyj_auditing');
        if(fyj_auditing!='0'){
            JxHint.alert(jx.project.tip109);//该单据已出库，不能执行
            return ;
        }
        var record = form.myRecord;
        var hdcall = function(){
            var endcall = function(data) {
                record.set("fyj_product_pick_out__fyj_out_state",'3');
                record.commit();
                self.form.loadRecord(record);
                self.initForm();
            };
            //发送请求
            var params = 'funid=fyj_product_pick_out&eventcode=setInvalid&keyid='+keyid;
            Request.postRequest(params, endcall);
        }
        hdcall();
	},
    showPick: function(){
        var self = this;
		var myform = this.form;
		var fyj_pick_id = myform.get("fyj_product_pick_out__fyj_pick_id");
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
		var fyj_apply_id = myform.get("fyj_product_pick_out__fyj_apply_id");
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
		var fyj_src_id = myform.get("fyj_product_pick_out__fyj_src_id");
		var fyj_src_type = myform.get("fyj_product_pick_out__fyj_src_type");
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