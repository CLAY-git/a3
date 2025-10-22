Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Dataaudit = Jxstar.findComboData('audit');
	var Datapay_terms = Jxstar.findComboData('pay_terms');

	var cols = [
	{col:{header:'状态', width:75, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Dataaudit
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Dataaudit[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Dataaudit.length; i++) {
				if (Dataaudit[i][0] == value)
					return Dataaudit[i][1];
			}
		}}, field:{name:'fyj_base_supplier__fyj_auditing',type:'string'}},
	{col:{header:'供应商编码', width:136, sortable:true}, field:{name:'fyj_base_supplier__fyj_supplier_code',type:'string'}},
	{col:{header:'供应商名称', width:139, sortable:true}, field:{name:'fyj_base_supplier__fyj_supplier_name',type:'string'}},
	{col:{header:'供应商简称', width:142, sortable:true}, field:{name:'fyj_base_supplier__fyj_supplier_jname',type:'string'}},
	{col:{header:'付款条件', width:149, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datapay_terms
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datapay_terms[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datapay_terms.length; i++) {
				if (Datapay_terms[i][0] == value)
					return Datapay_terms[i][1];
			}
		}}, field:{name:'fyj_base_supplier__fyj_pay_terms',type:'string'}},
	{col:{header:'法人代表', width:138, sortable:true}, field:{name:'fyj_base_supplier__fyj_legal_representative',type:'string'}},
	{col:{header:'开户银行', width:157, sortable:true}, field:{name:'fyj_base_supplier__fyj_depositary_bank',type:'string'}},
	{col:{header:'银行账号', width:202, sortable:true, hidden:true}, field:{name:'fyj_base_supplier__fyj_bank_account',type:'string'}},
	{col:{header:'社会信用代码', width:195, sortable:true}, field:{name:'fyj_base_supplier__fyj_social_credit_code',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true, defaultval:'fun_getUserName()', editable:false,
		editor:new Ext.form.TextField({
			maxLength:70
		})}, field:{name:'fyj_base_supplier__fyj_edit_user',type:'string'}},
	{col:{header:'编辑部门', width:154, sortable:true, defaultval:'fun_getDeptName()', editable:false,
		editor:new Ext.form.TextField({
			maxLength:50
		})}, field:{name:'fyj_base_supplier__fyj_edit_dept',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, defaultval:'fun_getToday()', align:'center',
		editable:false,
		editor:new Ext.form.DateField({
			format: 'Y-m-d',
			minValue: '1900-01-01'
		}),
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_base_supplier__fyj_edit_date',type:'date'}},
	{col:{header:'备注', width:221, sortable:true}, field:{name:'fyj_base_supplier__fyj_memo',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true, defaultval:'fun_getUserId()'}, field:{name:'fyj_base_supplier__fyj_edit_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true, defaultval:'fun_getDeptId()'}, field:{name:'fyj_base_supplier__fyj_edit_deptid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_supplier__fyj_supplier_id',type:'string'}},
	{col:{header:'修改人', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_supplier__fyj_modify_user',type:'string'}},
	{col:{header:'修改日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_base_supplier__fyj_modify_date',type:'date'}},
	{col:{header:'未核销金额', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_supplier__fyj_not_money',type:'float'}},
	{col:{header:'修改人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_supplier__fyj_modify_userid',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_base_supplier'
	};
	
	
	config.eventcfg = { 
	revokeOrder: function(){
        var self = this; 
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records)) return;
        var hdcall = function(){
            var endcall = function(data) {
                self.grid.getStore().reload();
            };
            //发送请求
            var params = 'funid=fyj_base_supplier&eventcode=revokeOrder';
            for (var i = 0; i < records.length; i++) { 
                params += '&keyid='+records[i].get('fyj_base_supplier__fyj_supplier_id'); 
                var auditing = records[i].get('fyj_base_supplier__fyj_auditing');
                if(auditing!='3'){
                    JxHint.alert(jx.project.notcheck);//该单据未审核，不能执行
                    return ;
                }
            }
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint,jx.project.checktip, function(btn) {//确定撤回当前记录吗
            if (btn == 'yes') hdcall();
        });      
    }
}
		
	return new Jxstar.GridNode(config);
}