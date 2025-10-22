Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'入库单号', width:144, sortable:true}, field:{name:'fyj_entrust_quality_list__fyj_in_code',type:'string'}},
	{col:{header:'供应商名称', width:151, sortable:true}, field:{name:'fyj_entrust_quality_list__fyj_supplier_name',type:'string'}},
	{col:{header:'送货单号', width:149, sortable:true}, field:{name:'fyj_entrust_quality_list__fyj_send_code',type:'string'}},
	{col:{header:'仓库', width:113, sortable:true}, field:{name:'fyj_entrust_quality_list__fyj_house_name',type:'string'}},
	{col:{header:'供应商编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_entrust_quality_list__fyj_supplier_code',type:'string'}},
	{col:{header:'货品编码', width:162, sortable:true}, field:{name:'fyj_entrust_quality_list__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:141, sortable:true}, field:{name:'fyj_entrust_quality_list__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:148, sortable:true}, field:{name:'fyj_entrust_quality_list__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:132, sortable:true}, field:{name:'fyj_entrust_quality_list__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:44, sortable:true}, field:{name:'fyj_entrust_quality_list__fyj_unit',type:'string'}},
	{col:{header:'入库数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_entrust_quality_list__fyj_in_num',type:'float'}},
	{col:{header:'已质检数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_entrust_quality_list__fyj_yet_num',type:'float'}},
	{col:{header:'未质检数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_entrust_quality_list__fyj_not_num',type:'float'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_entrust_quality_list__fyj_product_id',type:'string'}},
	{col:{header:'来源id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_entrust_quality_list__fyj_src_id',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_entrust_quality_list__fyj_house_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_entrust_quality_list__fyj_list_id',type:'string'}},
	{col:{header:'供应商id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_entrust_quality_list__fyj_supplier_id',type:'string'}},
	{col:{header:'入库单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_entrust_quality_list__fyj_in_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_entrust_quality_list'
	};
	
	
	config.eventcfg = {
    //质检按钮
    addQuality: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selectone(records))
            return;
        var fyj_list_id = records[0].get('fyj_entrust_quality_list__fyj_list_id');
        var fyj_not_num = records[0].get('fyj_entrust_quality_list__fyj_not_num');
        this.createWindowLocat(fyj_list_id, fyj_not_num, self)
    },
    //创建下达质检数量对话框
    createWindowLocat: function (fyj_list_id, fyj_not_num, self) {
        var self = this;
        var dataForm = new Ext.form.FormPanel({
            id: 'node_doss_depar_form1',
            style: 'padding:5px;',
            border: false,
            frame: false,
            baseCls: 'x-plain',
            items: [{
                    anchor: '100%',
                    border: false,
                    layout: 'column',
                    autoHeight: true,
                    items: [{
                            border: false,
                            columnWidth: 1,
                            layout: 'form',
                            style: 'padding-left:10px;',
                            items: [{
                                    xtype: 'numberfield',
                                    fieldLabel: jx.project.tip154,
                                    name: 'fyj_report_num',
                                    anchor: '100%',
                                    value: fyj_not_num
                                }
                            ]
                        }
                    ]
                }
            ]
        });
        //添加缺省值
        var form = dataForm.getForm();
        var self = this;
        //创建对话框
        var win = new Ext.Window({
            title: '提示',
            layout: 'fit',
            width: 300,
            height: 150,
            resizable: false,
            modal: true,
            closeAction: 'close',
            items: [dataForm],

            buttons: [{
                    text: jx.base.ok, //'确定'
                    handler: function () {
                        //数据校验
                        if (!form.isValid()) {
                            JxHint.alert(jx.event.datavalid); //'请确保输入的数据正确完整！'
                            return;
                        }
                        self.exebaoLocat(fyj_list_id, form, self);
                        win.close();
                    }
                }, {
                    text: jx.base.cancel, //'取消'
                    handler: function () {
                        win.close();
                    }
                }
            ]
        });
        win.show();
    },
    //确定后发送请求
    exebaoLocat: function (planids, form, self) {
        var endcall = function (data) {
            var nodeId = 'fyj_entrust_quality';
            var pageParam = {
                pageType: 'grid',
                whereSql: 'fyj_entrust_quality.fyj_quality_id = ?',
                whereValue: data.fyj_quality_id,
                whereType: 'string',
                showType: 'form'
            };
            Jxstar.createNode(nodeId, pageParam);
            self.grid.getStore().reload();
        };
        //发送请求
        var params = 'funid=fyj_entrust_quality_list&eventcode=addQuality&fyj_list_id=' + planids;
        params += JxUtil.getFormValues(form, false);
        Request.postRequest(params, endcall);
    }
}

var storeNumrenderTask = function(val, metaData, record) {
     var fyj_in_id = record.get('fyj_entrust_quality_list__fyj_in_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showReport( \'12\',\''+fyj_in_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_entrust_quality_list__fyj_in_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}
}
		
	return new Jxstar.GridNode(config);
}